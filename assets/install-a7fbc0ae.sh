#!/usr/bin/env bash
# LiToT 一起看 · Screening Room（Ubuntu 22.04 / 24.04，用 root 运行）
#
#   安装 / 更新：  bash screening.sh          （重复运行没关系，域名、口令、密码沿用上一次）
#   暂停：        bash screening.sh stop     （停掉，开机也不再启动；数据都在）
#   恢复：        bash screening.sh start
#   状态：        bash screening.sh status   （同时显示在 LiToT 里要填的地址，忘了就看这里）
#   体检：        bash screening.sh check    （服务、https 证书、地址逐项检查，告诉你卡在哪）
#   换地址：      bash screening.sh reset-key（地址泄露了就换一个，旧地址立刻失效）
#   家宽代理：    bash screening.sh proxy    （粘贴订阅、选节点；登录网站和要登录的网站走家宽 IP）/ proxy off
#   立即清理：    bash screening.sh clean    （每天也会自动跑一次）
#   彻底删除：    bash screening.sh uninstall（服务、程序、片子、配置全部删掉；装的 Chrome / Caddy 若是本脚本装的也一起卸）
#
# 装好后脚本会复制一份到 /usr/local/bin/litot-screening，以后也可以直接用：litot-screening stop / start / uninstall
#
# v77.704 群主：所有东西都在 LiToT 里（一起看、聊天、上传 / 删除片子、登录 B 站），服务器上不要网页、不要聊天。
#   所以不用原项目的 app.py 起服务，而是用这里写出来的 litot_app.py：只挂片库、上传、放映、B 站登录这些接口，再加一个删除片子；
#   原项目的网页和聊天都不挂。原项目的代码一个字不改（git pull 照常更新）。
#   对外只有 LiToT 专用入口（路径口令）；其他路径一律 404，也就不需要网页密码。
#
# 不会囤积：
#   · 放映时的视频分段只保留最近 10 秒左右，旧的边放边删；每一场的临时目录在放映结束后清掉，每天再兜底扫一次；
#   · Chrome 的缓存每天清（不在放映时才清，不影响 B 站登录）；
#   · 系统日志上限 200 MB；安装包缓存装完就清；
#   · 片库里的片子默认 30 天后自动删除（改 /etc/litot-cinema.conf 里的 FILM_KEEP_DAYS，0 = 不自动删）。
set -euo pipefail

say() { printf '\n\033[1m%s\033[0m\n' "$*"; }
die() { printf '\n\033[31m%s\033[0m\n' "$*" >&2; exit 1; }

[ "$(id -u)" = 0 ] || die "请用 root 运行（先输入 sudo -i）。"

DIR=/opt/clove-cinema-bili
LAUNCH_DIR=/opt/litot-screening
# 脚本自己的完整路径：要在 cd 之前取（v77.702 群主撞过：bash screening.sh 是相对路径，cd 到程序目录后找不到自己）
SELF=$(readlink -f "$0" 2>/dev/null || echo "$0")
CONF=/etc/litot-cinema.conf
BIN=/usr/local/bin/litot-screening
UNIT=litot-cinema
CF=/etc/caddy/Caddyfile
[ -f "$CONF" ] && . "$CONF"
FILM_KEEP_DAYS=${FILM_KEEP_DAYS:-30}

save_conf() {
  umask 077
  {
    printf 'DOMAIN=%q\nTOKEN=%q\n' "$DOMAIN" "$TOKEN"
    printf 'FILM_KEEP_DAYS=%q\nINSTALLED_CHROME=%q\nINSTALLED_CADDY=%q\n' "$FILM_KEEP_DAYS" "${INSTALLED_CHROME:-0}" "${INSTALLED_CADDY:-0}"
    printf 'PROXY=%q\nINSTALLED_SINGBOX=%q\n' "${PROXY:-0}" "${INSTALLED_SINGBOX:-0}"
  } > "$CONF"
}

# ---------------- 清理（每天一次，也可以手动跑） ----------------
do_clean() {
  local busy=0
  pgrep -u cinema -f 'Xvfb|chrome' >/dev/null 2>&1 && busy=1
  # 每一场放映的临时目录：没在放映就全清；在放映只清 4 小时前的（一场最长 3 小时）
  if [ "$busy" = 0 ]; then
    find /tmp -maxdepth 1 -name 'cinema-browser-*' -user cinema -exec rm -rf {} + 2>/dev/null || true
  else
    find /tmp -maxdepth 1 -name 'cinema-browser-*' -user cinema -mmin +240 -exec rm -rf {} + 2>/dev/null || true
  fi
  # Chrome 缓存（登录信息不在这里，不受影响）
  if [ "$busy" = 0 ] && [ -d "$DIR/bili-profile" ]; then
    for d in Cache 'Code Cache' GPUCache 'Service Worker/CacheStorage' 'Service Worker/ScriptCache' DawnCache GrShaderCache ShaderCache; do
      find "$DIR/bili-profile" -type d -path "*/$d" -prune -exec rm -rf {} + 2>/dev/null || true
    done
    rm -rf "$DIR/bili-profile/"*/'Crashpad' "$DIR/bili-profile/Crashpad" 2>/dev/null || true
  fi
  # 片库：超过 FILM_KEEP_DAYS 天的片子和字幕
  if [ "${FILM_KEEP_DAYS:-0}" -gt 0 ] 2>/dev/null && [ -d "$DIR/films" ]; then
    find "$DIR/films" -type f -mtime +"$FILM_KEEP_DAYS" -delete 2>/dev/null || true
    find "$DIR/films" -mindepth 1 -type d -empty -delete 2>/dev/null || true
  fi
  journalctl --vacuum-size=200M >/dev/null 2>&1 || true
}

# ---------------- 暂停 / 恢复 / 状态 ----------------
do_stop() {
  systemctl disable --now "$UNIT" >/dev/null 2>&1 || true
  pkill -u cinema >/dev/null 2>&1 || true
  do_clean
  say "已暂停：放映服务停了，开机也不会再启动。数据都在，恢复用：litot-screening start"
}
do_start() {
  [ -f /etc/systemd/system/$UNIT.service ] || die "还没有安装，先运行安装。"
  systemctl enable --now "$UNIT" >/dev/null 2>&1
  say "已恢复。"
}
do_status() {
  systemctl is-active --quiet "$UNIT" && echo "放映服务：运行中" || echo "放映服务：已停止"
  if [ -n "${DOMAIN:-}" ]; then printf '在 LiToT 填的地址：https://%s/litot-%s\n' "$DOMAIN" "$TOKEN"; fi
  { du -sh "$DIR/films" 2>/dev/null || true; } | awk '{print "片库占用：" $1}'
  { df -h / 2>/dev/null || true; } | awk 'NR==2 {print "硬盘剩余：" $4}'
  if [ "${PROXY:-0}" = 1 ]; then
    systemctl is-active --quiet litot-proxy && echo "家宽代理：开着（出口 IP $(curl -fsS -m 10 -x socks5h://127.0.0.1:$PPORT https://api.ipify.org 2>/dev/null || echo 查不到)）" || echo "家宽代理：设置了但没在运行（litot-screening proxy 重新设置）"
  else echo "家宽代理：没开"; fi
}

# ---------------- 家宽代理（v77.715 群主：X 不让机房 IP 登录；她的家宽是订阅里的一个 VLESS 节点） ----------------
# 订阅里选一个节点，sing-box 把它变成本机 127.0.0.1:$PPORT 的代理；只有「在服务器上登录网站」和要登录的网站（X）放映走它，其余照旧直连。
# 订阅链接只在这台服务器上输入（不显示、不保存），只保存选中的那个节点的配置（只有 root 能读）。
PPORT=18089
PDIR=/etc/litot-screening
set_app_proxy() {   # 放映服务知道有没有代理（单独一个 drop-in，重新安装不会冲掉）
  mkdir -p /etc/systemd/system/$UNIT.service.d
  if [ "${PROXY:-0}" = 1 ]; then printf '[Service]\nEnvironment=LITOT_PROXY=127.0.0.1:%s\n' "$PPORT" > /etc/systemd/system/$UNIT.service.d/proxy.conf
  else rm -f /etc/systemd/system/$UNIT.service.d/proxy.conf; fi
  systemctl daemon-reload
  systemctl is-active --quiet "$UNIT" && systemctl restart "$UNIT" || true
}
do_proxy() {
  case "${1:-set}" in
    off)
      systemctl disable --now litot-proxy >/dev/null 2>&1 || true
      rm -f /etc/systemd/system/litot-proxy.service "$PDIR/proxy.json"
      PROXY=0; save_conf; set_app_proxy
      say "家宽代理已关闭：登录网站和放映都走服务器自己的网络。"; return ;;
    set) ;;
    *) die "用法：litot-screening proxy（设置）/ litot-screening proxy off（关闭）" ;;
  esac
  [ -f "$LAUNCH_DIR/proxy_tool.py" ] || die "先重新运行一次安装命令（更新到新版本），再设置家宽代理。"
  if ! command -v sing-box >/dev/null 2>&1; then
    say "安装 sing-box（连接家宽节点用）…"
    mkdir -p /etc/apt/keyrings
    curl -fsSL --retry 5 --retry-all-errors https://sing-box.app/gpg.key -o /etc/apt/keyrings/sagernet.asc
    chmod a+r /etc/apt/keyrings/sagernet.asc
    echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/sagernet.asc] https://deb.sagernet.org/ * *" > /etc/apt/sources.list.d/sagernet.list
    apt_get update -y >/dev/null
    apt_get install -y sing-box >/dev/null
    INSTALLED_SINGBOX=1
  fi
  say "粘贴你的订阅链接（输入时不显示），然后回车："
  read -rs SUB; echo
  [ -n "$SUB" ] || die "没有输入订阅链接。"
  local tmp; tmp=$(mktemp); chmod 600 "$tmp"
  curl -fsSL -m 30 --retry 3 -A "v2rayN/6.42" "$SUB" -o "$tmp" || { rm -f "$tmp"; die "订阅下载失败：确认链接完整、没过期。"; }
  SUB=
  echo; python3 "$LAUNCH_DIR/proxy_tool.py" list "$tmp" | awk -F'\t' '{printf "  %3s  %s（%s）\n", $1, $2, $3}' || { rm -f "$tmp"; die "订阅里没有认得的节点。"; }
  say "输入要用的那个家宽节点的序号，然后回车："
  read -r N
  mkdir -p "$PDIR"; chmod 700 "$PDIR"
  python3 "$LAUNCH_DIR/proxy_tool.py" config "$tmp" "$N" "$PPORT" > "$PDIR/proxy.json" || { rm -f "$tmp" "$PDIR/proxy.json"; die "序号不对。"; }
  rm -f "$tmp"; chmod 600 "$PDIR/proxy.json"
  sing-box check -c "$PDIR/proxy.json" || die "这个节点的配置 sing-box 不认，换一个节点试试，或把上面的报错截图发给助手。"
  cat > /etc/systemd/system/litot-proxy.service <<UNITF
[Unit]
Description=LiToT Screening Room home proxy
After=network-online.target

[Service]
ExecStart=$(command -v sing-box) run -c $PDIR/proxy.json
Restart=on-failure

[Install]
WantedBy=multi-user.target
UNITF
  systemctl daemon-reload
  systemctl enable --now litot-proxy >/dev/null 2>&1
  systemctl restart litot-proxy
  sleep 3
  local ip me
  ip=$(curl -fsS -m 15 -x socks5h://127.0.0.1:$PPORT https://api.ipify.org 2>/dev/null || true)
  me=$(curl -4 -fsS -m 8 https://api.ipify.org 2>/dev/null || true)
  [ -n "$ip" ] || { systemctl disable --now litot-proxy >/dev/null 2>&1; die "连不上这个节点：换一个节点再试；看原因运行 journalctl -u litot-proxy -n 20 --no-pager"; }
  PROXY=1; save_conf; set_app_proxy
  say "家宽代理已开启：出口 IP $ip（服务器本身是 ${me:-?}）。"
  echo "  之后「在服务器上登录网站」和要登录的网站放映都走这个 IP。关闭：litot-screening proxy off"
}

# ---------------- 彻底删除 ----------------
do_uninstall() {
  say "正在彻底删除 Screening Room…"
  systemctl disable --now "$UNIT" litot-screening-clean.timer >/dev/null 2>&1 || true
  pkill -u cinema >/dev/null 2>&1 || true
  rm -f /etc/systemd/system/$UNIT.service /etc/systemd/system/litot-screening-clean.service /etc/systemd/system/litot-screening-clean.timer
  rm -f /etc/systemd/journald.conf.d/litot-screening.conf
  systemctl daemon-reload
  find /tmp -maxdepth 1 -name 'cinema-browser-*' -exec rm -rf {} + 2>/dev/null || true
  systemctl disable --now litot-proxy >/dev/null 2>&1 || true
  rm -f /etc/systemd/system/litot-proxy.service; rm -rf /etc/systemd/system/$UNIT.service.d "$PDIR"
  if [ "${INSTALLED_SINGBOX:-0}" = 1 ]; then apt-get purge -y sing-box >/dev/null 2>&1 || true; rm -f /etc/apt/sources.list.d/sagernet.list /etc/apt/keyrings/sagernet.asc; fi
  systemctl daemon-reload
  rm -rf "$DIR" "$LAUNCH_DIR"
  id cinema >/dev/null 2>&1 && userdel -r cinema >/dev/null 2>&1 || true
  # Caddy：本脚本装的就卸掉；原来就有的，换回安装前备份的配置
  if [ "${INSTALLED_CADDY:-0}" = 1 ]; then
    apt-get purge -y caddy >/dev/null 2>&1 || true
    rm -f /etc/apt/sources.list.d/caddy-stable.list /usr/share/keyrings/caddy-stable-archive-keyring.gpg
    rm -rf /etc/caddy
  elif [ -f "$CF" ] && grep -q 'LiToT Screening Room' "$CF"; then
    last=$(ls -1t "$CF".bak-* 2>/dev/null | head -1 || true)
    if [ -n "$last" ]; then cp "$last" "$CF"; else : > "$CF"; fi
    systemctl reload caddy 2>/dev/null || true
  fi
  [ "${INSTALLED_CHROME:-0}" = 1 ] && apt-get purge -y google-chrome-stable >/dev/null 2>&1 || true
  apt-get autoremove -y >/dev/null 2>&1 || true
  apt-get clean >/dev/null 2>&1 || true
  rm -f "$CONF" "$BIN"
  say "删干净了。记得在 LiToT「一起看 → 菜单 → Screening Room」里点 Disconnect。"
}

# ---------------- 体检 / 换地址（v77.708 兜底：忘了地址、地址泄露、连不上时自己能查） ----------------
apt_get() { apt-get -o DPkg::Lock::Timeout=600 "$@"; }   # 系统在自动更新时等它（最多 10 分钟），不直接报错

https_ok() {   # 先在本机验证证书和入口，再从公网绕一圈（有的服务商不支持绕回自己，只做参考）
  curl -fsS -m 8 --resolve "$DOMAIN:443:127.0.0.1" "https://$DOMAIN/litot-$TOKEN/cinema-api/space" >/dev/null 2>&1
}

do_check() {
  [ -n "${DOMAIN:-}" ] && [ -n "${TOKEN:-}" ] || die "还没有安装（没找到 $CONF）。先运行安装。"
  local bad=0
  if systemctl is-active --quiet "$UNIT"; then echo "✓ 放映服务在运行"; else echo "✗ 放映服务没在运行：运行 litot-screening start；还不行看 journalctl -u $UNIT -n 50 --no-pager"; bad=1; fi
  if curl -fsS -m 5 http://127.0.0.1:8770/cinema-api/space >/dev/null 2>&1; then echo "✓ 放映服务有响应"; else echo "✗ 放映服务没有响应：等一分钟再查；还不行运行 litot-screening start"; bad=1; fi
  if systemctl is-active --quiet caddy; then echo "✓ Caddy 在运行"; else echo "✗ Caddy 没在运行：运行 systemctl restart caddy；看原因 journalctl -u caddy -n 50 --no-pager"; bad=1; fi
  if https_ok; then echo "✓ https 证书和入口正常"; else
    echo "✗ https 还没通：证书可能还在申请（装完一两分钟内是正常的），或者申请失败。"
    echo "    常见原因：服务商控制台的防火墙 / 安全组没放行 80 和 443 端口；用自己的域名时没解析到这台服务器。"
    echo "    看 Caddy 的原因：journalctl -u caddy -n 30 --no-pager"; bad=1; fi
  case "$DOMAIN" in *.sslip.io) ;; *)
    local ip; ip=$(getent ahostsv4 "$DOMAIN" 2>/dev/null | awk 'NR==1{print $1}')
    local me; me=$(curl -4 -fsS -m 8 https://api.ipify.org 2>/dev/null || true)
    if [ -n "$me" ] && [ "$ip" != "$me" ]; then echo "✗ 域名 $DOMAIN 解析到的是 ${ip:-（没有解析）}，不是这台服务器 $me"; bad=1; else echo "✓ 域名解析正确"; fi ;;
  esac
  echo
  printf '在 LiToT 填的地址：https://%s/litot-%s\n' "$DOMAIN" "$TOKEN"
  [ "$bad" = 0 ] && echo "全部正常。LiToT 里还连不上的话，确认地址是整段复制的。" || true
}

do_reset_key() {
  [ -n "${DOMAIN:-}" ] && [ -n "${TOKEN:-}" ] && [ -f "$CF" ] || die "还没有安装（没找到 $CONF）。先运行安装。"
  TOKEN=$(head -c 12 /dev/urandom | od -An -tx1 | tr -d ' \n')
  # 先存新地址、再改 Caddy：中途出错也不会出现「配置里是旧地址、Caddy 用的是新地址」对不上
  save_conf
  sed -i -E "s#/litot-[0-9a-f]+/#/litot-$TOKEN/#" "$CF"   # 不管 Caddy 里现在是哪个口令都换掉（之前出过错也能修好）
  systemctl reload caddy 2>/dev/null || systemctl restart caddy 2>/dev/null || say "Caddy 没能重新加载：运行 systemctl restart caddy 后，新地址才生效。"
  say "地址已更换，旧地址立刻失效。在 LiToT「一起看 → 菜单 → Screening Room」里粘贴新地址，点 Connect："
  printf '\n      \033[1mhttps://%s/litot-%s\033[0m\n\n' "$DOMAIN" "$TOKEN"
}

case "${1:-install}" in
  stop) do_stop; exit 0 ;;
  start) do_start; exit 0 ;;
  status) do_status; exit 0 ;;
  check|doctor) do_check; exit 0 ;;
  address|addr) [ -n "${DOMAIN:-}" ] && printf 'https://%s/litot-%s\n' "$DOMAIN" "$TOKEN" || die "还没有安装。"; exit 0 ;;
  reset-key|new-key) do_reset_key; exit 0 ;;
  proxy) do_proxy "${2:-set}"; exit 0 ;;
  clean) do_clean; echo "清理完成。"; exit 0 ;;
  uninstall|remove) do_uninstall; exit 0 ;;
  install) ;;
  *) die "不认识的命令：$1（可用：install / stop / start / status / check / address / reset-key / proxy / clean / uninstall）" ;;
esac

# ================= 安装 / 更新 =================
. /etc/os-release 2>/dev/null || true
[ "${ID:-}" = ubuntu ] || say "提醒：这个脚本按 Ubuntu 写的，你的系统是 ${PRETTY_NAME:-未知}，可能需要手动调整。"
if ss -ltnp 2>/dev/null | grep -E ':(80|443)\s' | grep -vq caddy; then
  ss -ltnp | grep -E ':(80|443)\s' || true
  die "80 或 443 端口被别的程序占着（见上面）。先停掉它，再重新运行。"
fi

IP4=$(curl -4 -fsS -m 8 https://api.ipify.org 2>/dev/null || hostname -I 2>/dev/null | awk '{print $1}')
AUTO_DOMAIN=$(printf '%s' "$IP4" | tr '.' '-').sslip.io
if [ -z "${DOMAIN:-}" ]; then
  say "Screening Room 的域名：有自己的域名就填（先解析到这台服务器）；没有就直接按回车，用 $AUTO_DOMAIN（不用买域名）"
  read -r DOMAIN || true
  [ -n "$DOMAIN" ] || DOMAIN=$AUTO_DOMAIN
fi
DOMAIN=$(printf '%s' "$DOMAIN" | sed -E 's#^https?://##; s#/.*$##')
[ -n "$DOMAIN" ] && [ "$DOMAIN" != ".sslip.io" ] || die "没有填域名。"
TOKEN=${TOKEN:-$(head -c 12 /dev/urandom | od -An -tx1 | tr -d ' \n')}
# 自己的域名：先看解析对不对（不对也接着装，只是提醒 —— 证书要等解析生效才申请得下来）
case "$DOMAIN" in *.sslip.io) ;; *)
  DIP=$(getent ahostsv4 "$DOMAIN" 2>/dev/null | awk 'NR==1{print $1}')
  [ -z "$IP4" ] || [ "$DIP" = "$IP4" ] || say "提醒：域名 $DOMAIN 现在解析到 ${DIP:-（没有解析）}，不是这台服务器 $IP4。先去域名服务商那里改好，证书才申请得下来；改好后运行 litot-screening check。" ;;
esac
# 服务器自带防火墙开着时放行 80 / 443（服务商控制台里的安全组要自己去放行）
if command -v ufw >/dev/null 2>&1 && ufw status 2>/dev/null | grep -q "Status: active"; then
  ufw allow 80/tcp >/dev/null 2>&1 || true; ufw allow 443/tcp >/dev/null 2>&1 || true
  say "已在服务器防火墙（ufw）放行 80 和 443 端口。"
fi

say "安装系统依赖（第一次要几分钟）…"
export DEBIAN_FRONTEND=noninteractive
apt_get update -y >/dev/null
apt_get install -y python3 python3-venv git curl ffmpeg xvfb xauth pulseaudio pulseaudio-utils \
  debian-keyring debian-archive-keyring apt-transport-https gnupg \
  fonts-noto-cjk fonts-noto-color-emoji >/dev/null   # v77.714 群主：服务器浏览器里中文显示成方框 —— Ubuntu 服务器默认没有中文字体

if [ ! -x /opt/google/chrome/chrome ]; then
  say "安装 Google Chrome…"
  # 一百多 MB，从机房下载常断（HTTP/2 出错、传到一半断开）：走 HTTP/1.1，断了从断点接着下，最多 5 轮；包完整了才装
  # 完整 = 整个包读得通（dpkg-deb -I 只读开头，半截的包也能过，v77.701 群主撞过）
  for i in 1 2 3 4 5; do
    dpkg-deb --fsys-tarfile /tmp/chrome.deb >/dev/null 2>&1 && break
    curl -fL --http1.1 -C - --retry 5 --retry-delay 3 --retry-all-errors -o /tmp/chrome.deb https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb || sleep 3
  done
  dpkg-deb --fsys-tarfile /tmp/chrome.deb >/dev/null 2>&1 || { rm -f /tmp/chrome.deb; die "Chrome 下载了 5 轮都没下完整，过几分钟再运行一次。"; }
  apt_get install -y /tmp/chrome.deb >/dev/null
  rm -f /tmp/chrome.deb
  INSTALLED_CHROME=1
fi
if ! command -v caddy >/dev/null; then
  say "安装 Caddy（自动申请 https 证书）…"
  curl -1sLf --retry 5 --retry-delay 3 --retry-all-errors https://dl.cloudsmith.io/public/caddy/stable/gpg.key | gpg --dearmor --yes -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf --retry 5 --retry-delay 3 --retry-all-errors https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt > /etc/apt/sources.list.d/caddy-stable.list
  apt_get update -y >/dev/null
  apt_get install -y caddy >/dev/null
  INSTALLED_CADDY=1
fi
apt-get clean >/dev/null 2>&1 || true

# 程序（用普通用户 cinema 运行：Chrome 不能以 root 跑）
id cinema >/dev/null 2>&1 || useradd --system --create-home --shell /usr/sbin/nologin cinema
if [ -d "$DIR/.git" ]; then
  say "更新程序…"
  git -c safe.directory="$DIR" -C "$DIR" pull --ff-only -q || say "（更新失败，沿用现有版本）"
else
  say "下载程序…"
  git clone -q --depth 1 https://github.com/kittenuu/clove-cinema-bili "$DIR"
fi
cd "$DIR"
[ -d .venv ] || python3 -m venv .venv
.venv/bin/pip install -q --no-cache-dir -r requirements.txt
[ -f .env ] || cp .env.example .env
if grep -q '^CINEMA_ORIGIN=' .env; then sed -i "s#^CINEMA_ORIGIN=.*#CINEMA_ORIGIN=https://$DOMAIN#" .env; else echo "CINEMA_ORIGIN=https://$DOMAIN" >> .env; fi
mkdir -p films
chown -R cinema:cinema "$DIR"

# LiToT 自己的启动文件：只挂 LiToT 用得到的接口（见文件头）
mkdir -p "$LAUNCH_DIR"
cat > "$LAUNCH_DIR/litot_app.py" <<'PY'
"""LiToT Screening Room：用原项目的片库 / 上传 / 放映 / B 站登录接口，不挂它的网页和聊天。
另加：删除片子；任意网页链接的服务器放映（YouTube、X、抖音、微博、Vimeo……）。"""
import asyncio
import ipaddress
import json
import os
import re
import secrets
import shutil
import socket
import sys
import time
from pathlib import Path
from urllib.parse import urlparse, parse_qs, quote

CIN = Path(os.environ.get("CINEMA_DIR", "/opt/clove-cinema-bili"))
sys.path.insert(0, str(CIN))
os.chdir(CIN)

import app as cin  # noqa: E402  原项目的 app.py（读 .env、片库目录、上传、B 站信息）
import cloud_cinema as cc  # noqa: E402
from aiohttp import ClientSession, ClientTimeout, web  # noqa: E402
from server import setup_routes, _safe_id  # noqa: E402


async def delete_film(request):
    """删一部片子（整个文件夹：视频和字幕）。"""
    cin.check_post(request)
    fid = request.match_info["id"]
    if not _safe_id(fid):
        return web.json_response({"error": "片子不对"}, status=400)
    d = cin.ROOT / fid
    if d.is_symlink() or not d.is_dir() or d.resolve().parent != cin.ROOT:
        return web.json_response({"error": "没有这部片子"}, status=404)
    shutil.rmtree(d)
    return web.json_response({"ok": True})


# ---------------------------------------------------------------------------
# 任意网页链接的服务器放映
# 和 B 站那一路同一个办法：服务器上开 Chrome 打开网页，用网页自己的播放器放，录屏成 HLS。
# 不抓视频地址、不碰账号、不绕过访问控制；要登录的网站在服务器的浏览器里登录过才能看。
# 常见网站先换成它们干净的播放页（嵌入页 / 移动页），再找页面里最大的 <video> 全屏；
# 控制（暂停、播放、拖动）沿用原项目的接口，只把「哪个 video」换成我们挑出来的那个。
# ---------------------------------------------------------------------------

# v77.715 家宽代理（litot-screening proxy 设置后由 systemd 传进来 LITOT_PROXY=127.0.0.1:端口）：
# 「在服务器上登录网站」整个走代理（登录要像普通家庭网络）；放映只有要登录的网站走代理（PROXY_SITES），其余直连，不吃家宽流量
PROXY = os.environ.get("LITOT_PROXY", "").strip()
PROXY_SITES = ("x.com", "twitter.com", "twimg.com", "t.co")


def proxy_args(all_traffic):
    if not PROXY:
        return []
    if all_traffic:
        return [f"--proxy-server=http://{PROXY}"]
    import base64
    cond = " || ".join(f'host == "{d}" || dnsDomainIs(host, ".{d}")' for d in PROXY_SITES)
    pac = f'function FindProxyForURL(url, host) {{ if ({cond}) return "PROXY {PROXY}"; return "DIRECT"; }}'
    return [f"--proxy-pac-url=data:application/x-ns-proxy-autoconfig;base64,{base64.b64encode(pac.encode()).decode()}"]


def _host(u):
    try:
        return (urlparse(u).hostname or "").lower()
    except ValueError:
        return ""


def _is(host, *names):
    return any(host == n or host.endswith("." + n) for n in names)


def canonical(url):
    """常见网站换成更适合放映的页面。返回 (要打开的地址, 网站名)。"""
    u = urlparse(url)
    h = (u.hostname or "").lower()
    q = parse_qs(u.query)
    if _is(h, "youtube.com", "youtu.be", "youtube-nocookie.com"):
        vid = ""
        if h.endswith("youtu.be"):
            vid = u.path.strip("/").split("/")[0]
        elif u.path.startswith(("/shorts/", "/live/", "/embed/")):
            vid = u.path.split("/")[2] if len(u.path.split("/")) > 2 else ""
        else:
            vid = (q.get("v") or [""])[0]
        t = (q.get("t") or q.get("start") or ["0"])[0]
        t = int(re.sub(r"\D", "", t) or 0)
        if re.fullmatch(r"[\w-]{11}", vid or ""):
            return f"https://www.youtube.com/watch?v={vid}" + (f"&t={t}s" if t else ""), "YouTube"
        return url, "YouTube"
    if _is(h, "x.com", "twitter.com", "mobile.twitter.com"):
        # 推文的官方嵌入页：给别的网站嵌推文用的，不用登录也能放视频（直接开推文页会被登录框挡住、视频不加载）
        m = re.search(r"/status(?:es)?/(\d+)", u.path)
        return (f"https://platform.twitter.com/embed/Tweet.html?id={m.group(1)}&theme=dark&hideThread=true" if m else url), "X"
    if _is(h, "vimeo.com"):
        m = re.search(r"/(\d{6,})", u.path)
        return (f"https://player.vimeo.com/video/{m.group(1)}?autoplay=1" if m and not h.startswith("player.") else url), "Vimeo"
    if _is(h, "tiktok.com"):
        m = re.search(r"/video/(\d+)", u.path)
        return (f"https://www.tiktok.com/player/v1/{m.group(1)}?autoplay=1&controls=0&loop=0" if m else url), "TikTok"
    if _is(h, "douyin.com", "iesdouyin.com"):
        m = re.search(r"/(?:video|note)/(\d+)", u.path) or re.search(r"modal_id=(\d+)", u.query)
        return (f"https://www.douyin.com/video/{m.group(1)}" if m else url), "抖音"
    if _is(h, "weibo.com", "weibo.cn"):
        return url, "微博"
    if _is(h, "xiaohongshu.com", "xhslink.com"):
        return url, "小红书"
    if _is(h, "instagram.com"):
        return url, "Instagram"
    if _is(h, "twitch.tv"):
        return url, "Twitch"
    if _is(h, "v.qq.com"):
        return url, "腾讯视频"
    if _is(h, "iqiyi.com", "iq.com"):
        return url, "爱奇艺"
    if _is(h, "youku.com"):
        return url, "优酷"
    if _is(h, "mgtv.com"):
        return url, "芒果 TV"
    if _is(h, "ixigua.com"):
        return url, "西瓜视频"
    if _is(h, "kuaishou.com"):
        return url, "快手"
    if _is(h, "acfun.cn"):
        return url, "AcFun"
    if _is(h, "nicovideo.jp"):
        return url, "niconico"
    if _is(h, "dailymotion.com"):
        m = re.search(r"/video/(\w+)", u.path)
        return (f"https://www.dailymotion.com/embed/video/{m.group(1)}?autoplay=1" if m else url), "Dailymotion"
    if _is(h, "facebook.com", "fb.watch"):
        return url, "Facebook"
    if _is(h, "reddit.com"):
        return url, "Reddit"
    return url, (h[4:] if h.startswith("www.") else h)


def fallbacks(url):
    """首选页打不开时再试的地址（按顺序）。
    v77.713 群主实测 X：嵌入页显示「Not found」—— 标了敏感内容、限制嵌入的推文在嵌入页里看不到，这时再开推文页本身。"""
    u = urlparse(url)
    h = (u.hostname or "").lower()
    if _is(h, "x.com", "twitter.com", "mobile.twitter.com"):
        m = re.search(r"/status(?:es)?/(\d+)", u.path)
        if m:
            return [f"https://x.com/i/status/{m.group(1)}"]
    return []


def public_url(url):
    """只放公网的 http(s) 地址：不让这个接口去碰服务器自己或内网。"""
    try:
        u = urlparse(url)
    except ValueError:
        return False
    if u.scheme not in ("http", "https") or not u.hostname or u.username or u.password:
        return False
    try:
        infos = socket.getaddrinfo(u.hostname, u.port or (443 if u.scheme == "https" else 80), proto=socket.IPPROTO_TCP)
    except OSError:
        return False
    for info in infos:
        ip = ipaddress.ip_address(info[4][0])
        if not ip.is_global:
            return False
    return True


# 每次控制前都确认页面里有「挑视频」的函数：最大的、在播的、能读到时长的那个 <video>（含 shadow DOM）。
# 另外每 1.5 秒：跳过 YouTube 能跳的广告、关掉常见的遮罩（登录引导、Cookie 提示）不挡画面。
PAGE_KIT = r"""(()=>{if(window.__litot)return;window.__litot=1;
const all=()=>{const out=[];const walk=r=>{for(const v of r.querySelectorAll('video'))out.push(v);for(const e of r.querySelectorAll('*'))if(e.shadowRoot)walk(e.shadowRoot)};walk(document);return out};
window.__lv=()=>{let best=null,score=-1;for(const v of all()){const r=v.getBoundingClientRect();const s=Math.max(r.width*r.height,1)+(v.readyState>=1?1e6:0)+(!v.paused?1e7:0)+(Number.isFinite(v.duration)&&v.duration>0?1e5:0);if(s>score){score=s;best=v}}return best};
const tick=()=>{try{
 for(const b of document.querySelectorAll('.ytp-skip-ad-button,.ytp-ad-skip-button,.ytp-ad-skip-button-modern,.videoAdUiSkipButton'))b.click();
 const ad=document.querySelector('.ad-showing video');if(ad&&Number.isFinite(ad.duration)&&ad.duration>0&&ad.duration<120)ad.currentTime=ad.duration;
}catch(e){}};setInterval(tick,1500);
const st=document.createElement('style');st.textContent='video::-webkit-media-controls{display:none!important}html,body{cursor:none!important}';document.documentElement.append(st);
})()"""

# 视频没自己开始加载时（只放了封面、要点一下才开始）：滚到视频那里，点视频和常见的播放按钮，再 play() 一次
KICK = r"""(async()=>{const v=window.__lv&&window.__lv();
const sel='[data-testid="playButton"],[aria-label="Play"],[aria-label="play"],[aria-label="播放"],[aria-label="Play video"],.vjs-big-play-button,.ytp-large-play-button,.xgplayer-start,.xgplayer-play,.plyr__control--overlaid,.jw-icon-display,.play-button,.playButton,button[class*="play" i]';
for(const b of document.querySelectorAll(sel)){try{b.click()}catch(e){}}
for(const b of document.querySelectorAll('button,[role="button"]')){const t=(b.innerText||'').trim();if(/^(show|显示|查看|view|reveal)$/i.test(t)){try{b.click()}catch(e){}}}
if(v){try{v.scrollIntoView({block:'center'})}catch(e){}try{v.click()}catch(e){}try{v.muted=true;await v.play()}catch(e){}}
return v?v.readyState:-1})()"""

# 找不到视频时，记下网页当时是什么样（标题、网址、开头几句字），好判断是要登录、被拦，还是没有视频
DIAG = r"""(()=>({url:location.href,title:document.title,videos:document.querySelectorAll('video').length,text:(document.body&&document.body.innerText||'').replace(/\s+/g,' ').slice(0,200)}))()"""

# 让挑出来的 video 占满屏幕：先用元素全屏（需要「用户手势」，由调试接口代点）；全屏不成就用样式铺满
FULLSCREEN = r"""(async()=>{const v=window.__lv&&window.__lv();if(!v)return false;
if(document.fullscreenElement===v)return true;
try{if(document.fullscreenElement)await document.exitFullscreen();await v.requestFullscreen({navigationUI:'hide'});return true}catch(e){}
v.style.cssText+=';position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;max-width:none!important;max-height:none!important;z-index:2147483647!important;background:#000!important;object-fit:contain!important;transform:none!important';
document.documentElement.style.overflow='hidden';return true})()"""


class WebPlayback(cc.Playback):
    def __init__(self, url, site, more=()):
        super().__init__("", 1)
        self.url, self.site = url, site
        self.more = list(more)   # 首选页没有视频时依次再试
        self.title = ""

    async def _target(self, client, port):
        async with client.get(f"http://127.0.0.1:{port}/json/list") as r:
            targets = await r.json()
        pages = [x for x in targets if x.get("type") == "page" and x.get("url", "").startswith(("http://", "https://"))]
        if not pages:
            raise RuntimeError("no page")
        wsurl = pages[0]["webSocketDebuggerUrl"]
        if not wsurl.startswith((f"ws://127.0.0.1:{port}/", f"ws://localhost:{port}/")):
            raise RuntimeError("invalid local target")
        return pages[0], wsurl

    async def evaluate(self, expr, gesture=False):
        # 原项目的控制接口写的是 document.querySelector('video')：换成我们挑出来的那个
        expr = expr.replace("document.querySelector('video')", "(window.__lv&&window.__lv())")
        path = cc.PROFILE / "DevToolsActivePort"
        await self.wait_path(path)
        port = int(path.read_text().splitlines()[0])
        async with ClientSession(timeout=ClientTimeout(total=10), trust_env=False) as client:
            _, wsurl = await self._target(client, port)
            async with client.ws_connect(wsurl) as ws:
                n = 0
                for e in (PAGE_KIT, expr):
                    n += 1
                    await ws.send_json({"id": n, "method": "Runtime.evaluate", "params": {"expression": e, "returnByValue": True, "awaitPromise": True, "userGesture": gesture}})
                    async for m in ws:
                        d = m.json()
                        if d.get("id") == n:
                            value = d.get("result", {}).get("result", {}).get("value")
                            break
                return value

    async def find_video(self):
        """在当前页面里找能播的视频（最多 40 秒）：没就绪就点一下播放，视频在别家 iframe 里就打开那个 iframe；
        页面明显是「不存在 / 要登录」时提前结束。返回 (视频信息或 None, 页面诊断)"""
        hopped = False
        d = {}
        for i in range(80):
            if self.closed:
                return None, d
            try:
                info = await self.evaluate("(()=>{const v=document.querySelector('video');return v&&v.readyState>=1?{duration:v.duration,title:document.title}:null})()")
                if info:
                    return info, d
                if i >= 6 and i % 4 == 2:   # 3 秒后还没就绪：每 2 秒点一次播放
                    await self.evaluate(KICK, gesture=True)
                if i >= 10 and i % 6 == 4:   # 5 秒后：页面已经写着不存在 / 要登录就不用等满
                    d = await self.evaluate(DIAG) or {}
                    t = (str(d.get("title", "")) + " " + str(d.get("text", ""))).lower()
                    if not d.get("videos") and re.search(r"not found|doesn.t exist|log ?in|sign ?in|登录|不存在", t):
                        return None, d
                if i >= 20 and not hopped:   # 10 秒还没找到：视频可能在别家的 iframe 里，直接打开最大的那个
                    hopped = True
                    await self.evaluate("(()=>{let b=null,s=0;for(const f of document.querySelectorAll('iframe[src]')){const r=f.getBoundingClientRect();if(r.width*r.height>s&&/^https?:/.test(f.src)){s=r.width*r.height;b=f}}if(b){location.href=b.src;return true}return false})()")
            except Exception:
                pass
            await asyncio.sleep(.5)
        try:
            d = await self.evaluate(DIAG) or {}
        except Exception:
            pass
        return None, d

    async def page_url(self):
        path = cc.PROFILE / "DevToolsActivePort"
        port = int(path.read_text().splitlines()[0])
        async with ClientSession(timeout=ClientTimeout(total=8), trust_env=False) as client:
            page, _ = await self._target(client, port)
            return page.get("url", "")

    async def run(self):
        stage = "display"
        try:
            display = next(n for n in range(120, 190) if not Path(f"/tmp/.X11-unix/X{n}").exists() and not Path(f"/tmp/.X{n}-lock").exists())
            auth = self.directory / "Xauthority"
            auth.touch(mode=0o600)
            self.env.update(DISPLAY=f":{display}", XAUTHORITY=str(auth))
            await self.command("xauth", "-f", auth, "add", f":{display}", ".", secrets.token_hex(16))
            await self.spawn("Xvfb", f":{display}", "-screen", "0", "768x432x24", "-nolisten", "tcp", "-auth", auth)
            await self.wait_path(Path(f"/tmp/.X11-unix/X{display}"))
            stage = "audio"
            cookie = self.directory / "pulse.cookie"
            cookie.write_bytes(os.urandom(256)); cookie.chmod(0o600)
            self.env["PULSE_COOKIE"] = str(cookie)
            await self.spawn("pulseaudio", "--daemonize=no", "--exit-idle-time=-1", "--log-target=stderr", "-n", "-L", f"module-native-protocol-unix socket={self.directory}/pulse.sock auth-cookie={cookie}", "-L", "module-null-sink sink_name=cinema rate=44100 channels=2")
            await self.wait_path(self.directory / "pulse.sock")
            await self.command("pactl", "set-default-sink", "cinema")
            stage = "browser"
            (cc.PROFILE / "Default").mkdir(parents=True, exist_ok=True)
            (cc.PROFILE / "DevToolsActivePort").unlink(missing_ok=True)
            await self.spawn(cc.CHROME, "--no-first-run", "--disable-features=Translate,TranslateUI", "--disable-translate", "--lang=zh-CN", "--accept-lang=zh-CN,zh,en",
                             "--disable-dev-shm-usage", "--disable-sync", "--kiosk", "--window-size=768,432", "--autoplay-policy=no-user-gesture-required",
                             "--disable-notifications", "--deny-permission-prompts", "--remote-debugging-port=0", "--remote-debugging-address=127.0.0.1",
                             *proxy_args(False), f"--user-data-dir={cc.PROFILE}", self.url)
            stage = "video"
            info, d = await self.find_video()
            for nxt in self.more:   # 首选页没有视频：换下一个地址再找
                if info or self.closed:
                    break
                print("web cinema: no video on", json.dumps(d, ensure_ascii=False)[:300], "-> trying", nxt, flush=True)
                try:
                    await self.evaluate(f"(()=>{{location.href={json.dumps(nxt)};return true}})()")
                except Exception:
                    pass
                await asyncio.sleep(2)
                info, d = await self.find_video()
            if self.closed:
                return
            if not info:
                print("web cinema: no video on", json.dumps(d, ensure_ascii=False)[:400], flush=True)
                t = (str(d.get("title", "")) + " " + str(d.get("text", ""))).lower()
                if re.search(r"log ?in|sign ?in|登录|登入|注册|验证|robot|captcha|verify", t):
                    self.error = "这个网页需要登录或验证才能看，服务器上没有登录。"
                    raise RuntimeError("login")
                if re.search(r"not found|doesn.t exist|deleted|unavailable|不存在|已删除|无法查看", t):
                    self.error = "网页显示这个内容不存在或无法查看（可能已删除、仅限登录或被限制）。"
                    raise RuntimeError("unavailable")
                raise RuntimeError("no video")
            self.title = str(info.get("title") or "")[:200]
            ok = await self.evaluate("(async()=>{const v=document.querySelector('video');if(!v)return false;v.muted=false;v.volume=.8;try{await v.play()}catch(e){}return true})()", gesture=True)
            if not ok:
                raise RuntimeError("cannot play")
            stage = "layout"
            await self.evaluate(FULLSCREEN, gesture=True)
            self.display = display
            stage = "encoder"
            await self.start_encoder()
        except asyncio.CancelledError:
            raise
        except Exception as e:
            print("web cinema:", stage, type(e).__name__, str(e)[:180], flush=True)
            if not self.error:
                self.error = "这个网页上没有找到能播放的视频。" if stage == "video" else "服务器播放器未能启动。"
            await self.terminate_children()

    async def state(self):
        info = await self.evaluate("(()=>{const v=document.querySelector('video');return v?{position:v.currentTime,duration:Number.isFinite(v.duration)?v.duration:0,live:!Number.isFinite(v.duration),paused:v.paused,ended:v.ended,danmaku:false,title:document.title,full:document.fullscreenElement===v}:null})()")
        if info and not info.get("full"):
            # 网站换了 video 元素（广告放完、切到正片）：重新铺满
            try:
                await self.evaluate(FULLSCREEN, gesture=True)
            except Exception:
                pass
        if info and info.get("title"):
            self.title = str(info["title"])[:200]
        return info or {}


async def web_start(request):
    cin.check_post(request)
    if request.content_length is None or request.content_length > 4096:
        raise web.HTTPBadRequest()
    try:
        d = await request.json()
        url = str(d["url"]).strip()
        if len(url) > 2000 or not re.match(r"https?://", url):
            raise ValueError()
    except (ValueError, KeyError, TypeError):
        return cc.reply({"error": "无效的链接"}, 400)
    page, site = canonical(url)
    if not await asyncio.get_running_loop().run_in_executor(None, public_url, page):
        return cc.reply({"error": "只能放映公网上的网页"}, 400)
    async with cc.LOCK:
        if cc.login and not cc.login.closed:
            if cc.login.finished or (cc.login.worker and cc.login.worker.done()):
                await cc.login.close()
            else:
                return cc.reply({"error": "请先完成或退出 B 站扫码登录"}, 409)
        if cc.active and not cc.active.closed:
            await cc.active.close()
        await close_remote()
        if not cc.enough_memory():
            return cc.reply({"error": "服务器暂时没有足够空闲内存，请稍后再试。"}, 503)
        cc.active = WebPlayback(page, site, [x for x in fallbacks(url) if x != page])
        cc.active.worker = asyncio.create_task(cc.active.run())
        cc.active.watchdog = asyncio.create_task(cc.active.expiry())
        return cc.reply({"id": cc.active.token, "site": site})


META_RE = {
    "title": [r'<meta[^>]+property=["\']og:title["\'][^>]+content=["\']([^"\']+)', r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:title', r'<meta[^>]+name=["\']twitter:title["\'][^>]+content=["\']([^"\']+)', r"<title[^>]*>([^<]+)</title>"],
    "cover": [r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']+)', r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:image', r'<meta[^>]+name=["\']twitter:image["\'][^>]+content=["\']([^"\']+)'],
    "desc": [r'<meta[^>]+property=["\']og:description["\'][^>]+content=["\']([^"\']+)', r'<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']+)'],
}


def _unescape(s):
    import html
    return html.unescape(s).strip()


async def web_meta(request):
    """链接的片名、封面、简介（在你自己的服务器上读网页的 og 标签；读不到就只给网站名）。"""
    url = request.query.get("url", "").strip()
    if len(url) > 2000 or not re.match(r"https?://", url):
        return cc.reply({"error": "无效的链接"}, 400)
    page, site = canonical(url)
    out = {"site": site, "url": page}
    if not await asyncio.get_running_loop().run_in_executor(None, public_url, page):
        return cc.reply(out)
    h = _host(page)
    try:
        if _is(h, "youtube.com"):
            code, body = await cin.curl("-fL", f"https://www.youtube.com/oembed?format=json&url={quote(page, safe='')}", limit=65536)
            d = json.loads(body or b"{}")
            out.update(title=d.get("title", ""), owner=d.get("author_name", ""), cover=d.get("thumbnail_url", ""))
            return cc.reply(out)
        if _is(h, "x.com"):
            code, body = await cin.curl("-fL", f"https://publish.twitter.com/oembed?omit_script=1&url={quote(page, safe='')}", limit=65536)
            d = json.loads(body or b"{}")
            text = re.sub(r"<[^>]+>", " ", d.get("html", ""))
            out.update(title=_unescape(re.sub(r"\s+", " ", text))[:80], owner=d.get("author_name", ""))
            return cc.reply(out)
        if _is(h, "vimeo.com"):
            code, body = await cin.curl("-fL", f"https://vimeo.com/api/oembed.json?url={quote(url, safe='')}", limit=65536)
            d = json.loads(body or b"{}")
            out.update(title=d.get("title", ""), owner=d.get("author_name", ""), cover=d.get("thumbnail_url", ""), duration=d.get("duration", 0))
            return cc.reply(out)
        code, body = await cin.curl("-fL", "--max-redirs", "5", "-A", "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36", "-H", "Accept-Language: zh-CN,zh;q=0.9,en;q=0.8", page, limit=1024 * 1024)
        text = (body or b"").decode("utf-8", errors="replace")
        for key, pats in META_RE.items():
            for p in pats:
                m = re.search(p, text, re.I)
                if m:
                    out[key] = _unescape(m.group(1))[:300]
                    break
    except Exception:
        pass
    if out.get("cover", "").startswith("//"):
        out["cover"] = "https:" + out["cover"]
    return cc.reply(out)


# ---------------------------------------------------------------------------
# 在服务器上登录网站（v77.713 群主：X 的敏感内容要登录、在设置里打开「显示敏感内容」才能看）
# 远程操作服务器上的浏览器：LiToT 里看画面、点画面、打字。登录状态存在和放映共用的浏览器资料夹里，以后放映就是登录后的样子。
# 账号密码只在她的手机和她自己的服务器之间传；这里不记录输入的内容。同一时间只开一个，和放映、B 站扫码互斥。
# ---------------------------------------------------------------------------
remote = None
RW, RH = 540, 960


class RemoteBrowser(cc.Playback):
    def __init__(self, url):
        super().__init__("", 1)
        self.url = url
        self.ready = False

    async def cdp(self, method, params=None):
        path = cc.PROFILE / "DevToolsActivePort"
        port = int(path.read_text().splitlines()[0])
        async with ClientSession(timeout=ClientTimeout(total=10), trust_env=False) as client:
            async with client.get(f"http://127.0.0.1:{port}/json/list") as r:
                targets = await r.json()
            pages = [x for x in targets if x.get("type") == "page"]
            if not pages:
                raise RuntimeError("no page")
            wsurl = pages[0]["webSocketDebuggerUrl"]
            if not wsurl.startswith((f"ws://127.0.0.1:{port}/", f"ws://localhost:{port}/")):
                raise RuntimeError("invalid local target")
            async with client.ws_connect(wsurl, max_msg_size=32 * 1024 * 1024) as ws:
                await ws.send_json({"id": 1, "method": method, "params": params or {}})
                async for m in ws:
                    d = m.json()
                    if d.get("id") == 1:
                        return d.get("result") or {}

    async def run(self):
        try:
            display = next(n for n in range(120, 190) if not Path(f"/tmp/.X11-unix/X{n}").exists() and not Path(f"/tmp/.X{n}-lock").exists())
            auth = self.directory / "Xauthority"
            auth.touch(mode=0o600)
            self.env.update(DISPLAY=f":{display}", XAUTHORITY=str(auth))
            await self.command("xauth", "-f", auth, "add", f":{display}", ".", secrets.token_hex(16))
            await self.spawn("Xvfb", f":{display}", "-screen", "0", f"{RW}x{RH}x24", "-nolisten", "tcp", "-auth", auth)
            await self.wait_path(Path(f"/tmp/.X11-unix/X{display}"))
            (cc.PROFILE / "Default").mkdir(parents=True, exist_ok=True)
            (cc.PROFILE / "DevToolsActivePort").unlink(missing_ok=True)
            await self.spawn(cc.CHROME, "--no-first-run", "--disable-features=Translate,TranslateUI", "--disable-translate", "--lang=zh-CN", "--accept-lang=zh-CN,zh,en",
                             "--disable-dev-shm-usage", "--disable-sync", "--kiosk", f"--window-size={RW},{RH}", "--disable-notifications", "--deny-permission-prompts",
                             "--remote-debugging-port=0", "--remote-debugging-address=127.0.0.1", *proxy_args(True), f"--user-data-dir={cc.PROFILE}", self.url)
            await self.wait_path(cc.PROFILE / "DevToolsActivePort", 20)
            self.ready = True
        except asyncio.CancelledError:
            raise
        except Exception as e:
            print("remote browser:", type(e).__name__, str(e)[:160], flush=True)
            self.error = "服务器上的浏览器没能打开。"
            await self.terminate_children()

    async def expiry(self):
        while not self.closed:
            await asyncio.sleep(5)
            now = time.monotonic()
            if now - self.last > 120 or now - self.started > 1800:
                await self.close()
                return


async def close_remote():
    global remote
    if remote and not remote.closed:
        await remote.close()
    remote = None


def get_remote(request):
    if not remote or remote.closed or not secrets.compare_digest(request.match_info["token"], remote.token):
        raise web.HTTPNotFound()
    remote.last = time.monotonic()
    return remote


async def remote_start(request):
    global remote
    cin.check_post(request)
    try:
        d = await request.json()
        url = str(d.get("url") or "").strip() or "about:blank"
        if url != "about:blank" and not re.match(r"https?://", url):
            url = "https://" + url
    except Exception:
        return cc.reply({"error": "无效的地址"}, 400)
    if url != "about:blank" and not await asyncio.get_running_loop().run_in_executor(None, public_url, url):
        return cc.reply({"error": "只能打开公网上的网页"}, 400)
    async with cc.LOCK:
        if cc.login and not cc.login.closed:
            await cc.login.close()
        if cc.active and not cc.active.closed:
            await cc.active.close()
        await close_remote()
        if not cc.enough_memory():
            return cc.reply({"error": "服务器暂时没有足够空闲内存，请稍后再试。"}, 503)
        remote = RemoteBrowser(url)
        remote.worker = asyncio.create_task(remote.run())
        remote.watchdog = asyncio.create_task(remote.expiry())
        return cc.reply({"id": remote.token, "width": RW, "height": RH})


async def remote_shot(request):
    r = get_remote(request)
    if r.error:
        return cc.reply({"error": r.error}, 409)
    if not r.ready:
        return cc.reply({"error": "starting"}, 425)
    try:
        res = await r.cdp("Page.captureScreenshot", {"format": "jpeg", "quality": 62})
        meta = await r.cdp("Runtime.evaluate", {"expression": "({url:location.href,title:document.title})", "returnByValue": True})
        info = ((meta.get("result") or {}).get("value")) or {}
    except Exception:
        return cc.reply({"error": "starting"}, 425)
    import base64
    body = base64.b64decode(res.get("data", "") or b"")
    return web.Response(body=body, content_type="image/jpeg", headers={"Cache-Control": "no-store", "X-Url": quote(str(info.get("url", ""))[:500], safe=":/?=&%#.-_~"), "Access-Control-Expose-Headers": "X-Url"})


KEYS = {"Enter": 13, "Backspace": 8, "Tab": 9, "Escape": 27, "ArrowDown": 40, "ArrowUp": 38}


async def remote_act(request):
    cin.check_post(request)
    r = get_remote(request)
    if not r.ready:
        return cc.reply({"error": "starting"}, 425)
    try:
        d = await request.json()
        act = d.get("act")
        if act == "tap":
            x = max(0.0, min(1.0, float(d["x"]))) * RW
            y = max(0.0, min(1.0, float(d["y"]))) * RH
            for t in ("mousePressed", "mouseReleased"):
                await r.cdp("Input.dispatchMouseEvent", {"type": t, "x": x, "y": y, "button": "left", "clickCount": 1})
        elif act == "scroll":
            await r.cdp("Input.dispatchMouseEvent", {"type": "mouseWheel", "x": RW / 2, "y": RH / 2, "deltaX": 0, "deltaY": max(-3000, min(3000, float(d.get("dy", 0))))})
        elif act == "type":
            text = str(d.get("text", ""))[:500]
            if text:
                await r.cdp("Input.insertText", {"text": text})
        elif act == "key":
            k = str(d.get("key", ""))
            if k not in KEYS:
                return cc.reply({"error": "bad key"}, 400)
            for t in ("keyDown", "keyUp"):
                await r.cdp("Input.dispatchKeyEvent", {"type": t, "key": k, "code": k, "windowsVirtualKeyCode": KEYS[k], "nativeVirtualKeyCode": KEYS[k], **({"text": "\r"} if k == "Enter" and t == "keyDown" else {})})
        elif act == "back":
            await r.cdp("Runtime.evaluate", {"expression": "history.back()"})
        elif act == "reload":
            await r.cdp("Page.reload", {})
        elif act == "go":
            url = str(d.get("url", "")).strip()
            if not re.match(r"https?://", url):
                url = "https://" + url
            if not await asyncio.get_running_loop().run_in_executor(None, public_url, url):
                return cc.reply({"error": "只能打开公网上的网页"}, 400)
            await r.cdp("Page.navigate", {"url": url})
        else:
            return cc.reply({"error": "bad act"}, 400)
        return cc.reply({"ok": True})
    except (KeyError, ValueError, TypeError):
        return cc.reply({"error": "bad request"}, 400)
    except Exception:
        return cc.reply({"error": "浏览器暂时没有响应"}, 409)


async def remote_close(request):
    cin.check_post(request)
    async with cc.LOCK:
        get_remote(request)
        await close_remote()
    return cc.reply({"ok": True})


async def nothing(request):
    raise web.HTTPNotFound()


@web.middleware
async def one_browser(request, handler):
    """B 站放映、B 站扫码是原项目的接口，不知道这里的远程浏览器 —— 它们开始前先关掉远程浏览器（同一个浏览器资料夹只能开一个）"""
    if request.method == "POST" and request.path in ("/cinema-api/cloud/start", "/cinema-api/cloud/login/start"):
        async with cc.LOCK:
            await close_remote()
    return await handler(request)


def make_app():
    a = web.Application(client_max_size=cin.LIMIT, middlewares=[one_browser])
    setup_routes(a, root=cin.ROOT, prefix="/cinema-api")
    a.router.add_post("/cinema-api/upload", cin.upload)
    a.router.add_get("/cinema-api/space", cin.space)
    a.router.add_get("/cinema-api/bili/info", cin.bili_info)
    a.router.add_get("/cinema-api/b23", cin.b23)
    a.router.add_post("/cinema-api/litot/delete/{id}", delete_film)
    a.router.add_post("/cinema-api/litot/web/start", web_start)
    a.router.add_get("/cinema-api/litot/web/meta", web_meta)
    a.router.add_get("/cinema-api/litot/info", lambda r: cc.reply({"web": True, "remote": True, "proxy": bool(PROXY), "version": 4}))
    a.router.add_post("/cinema-api/litot/remote/start", remote_start)
    a.router.add_get("/cinema-api/litot/remote/{token}/shot.jpg", remote_shot)
    a.router.add_post("/cinema-api/litot/remote/{token}/act", remote_act)
    a.router.add_post("/cinema-api/litot/remote/{token}/close", remote_close)
    cc.setup(a)
    a.router.add_get("/", nothing)
    return a


if __name__ == "__main__":
    host = os.environ.get("CINEMA_BIND", "127.0.0.1")
    port = int(os.environ.get("CINEMA_PORT", "8770"))
    print(f"[litot-screening] films={cin.ROOT} http://{host}:{port}", flush=True)
    web.run_app(make_app(), host=host, port=port, print=None)
PY
cat > "$LAUNCH_DIR/proxy_tool.py" <<'PYT'
"""LiToT Screening Room · 家宽代理：把订阅里的一个节点变成服务器本机的代理（sing-box）。
用法：
  python3 proxy_tool.py list <订阅文件>            列出节点：序号、名字、类型、服务器
  python3 proxy_tool.py config <订阅文件> <序号> <端口>   输出 sing-box 配置（JSON）
订阅内容由调用方下载好存成文件（不在这里联网）。支持 vless / vmess / trojan / ss / hysteria2 链接，base64 或明文一行一个。"""
import base64
import json
import sys
from urllib.parse import urlparse, parse_qs, unquote


def b64(s):
    s = s.strip().replace("-", "+").replace("_", "/")
    s += "=" * (-len(s) % 4)
    return base64.b64decode(s).decode("utf-8", errors="replace")


def lines_of(raw):
    raw = raw.strip()
    if "://" not in raw.split("\n")[0]:
        try:
            raw = b64(raw)
        except Exception:
            pass
    return [x.strip() for x in raw.splitlines() if "://" in x]


def q1(q, k, d=""):
    return (q.get(k) or [d])[0]


def tls_of(q, host, security):
    if security not in ("tls", "reality", "xtls"):
        return None
    t = {"enabled": True, "server_name": q1(q, "sni") or q1(q, "peer") or q1(q, "host") or host}
    fp = q1(q, "fp")
    t["utls"] = {"enabled": True, "fingerprint": fp or "chrome"}
    if q1(q, "alpn"):
        t["alpn"] = [x for x in unquote(q1(q, "alpn")).split(",") if x]
    if q1(q, "allowInsecure") in ("1", "true") or q1(q, "insecure") in ("1", "true"):
        t["insecure"] = True
    if security == "reality":
        t["reality"] = {"enabled": True, "public_key": q1(q, "pbk"), "short_id": q1(q, "sid")}
    return t


def transport_of(q):
    typ = q1(q, "type", "tcp")
    if typ == "ws":
        tr = {"type": "ws", "path": unquote(q1(q, "path", "/"))}
        if q1(q, "host"):
            tr["headers"] = {"Host": q1(q, "host")}
        return tr
    if typ == "grpc":
        return {"type": "grpc", "service_name": unquote(q1(q, "serviceName"))}
    if typ in ("http", "h2"):
        tr = {"type": "http", "path": unquote(q1(q, "path", "/"))}
        if q1(q, "host"):
            tr["host"] = [q1(q, "host")]
        return tr
    if typ == "httpupgrade":
        return {"type": "httpupgrade", "path": unquote(q1(q, "path", "/")), "host": q1(q, "host")}
    return None


def parse(line):
    """一条链接 → (名字, 类型, 服务器, sing-box outbound)；不认得的返回 None"""
    scheme = line.split("://", 1)[0].lower()
    if scheme == "vmess":
        d = json.loads(b64(line.split("://", 1)[1]))
        q = {k: [str(v)] for k, v in d.items() if v not in (None, "")}
        q.setdefault("type", [d.get("net") or "tcp"])
        out = {"type": "vmess", "server": d.get("add"), "server_port": int(d.get("port")), "uuid": d.get("id"),
               "security": d.get("scy") or "auto", "alter_id": int(d.get("aid") or 0)}
        t = tls_of(q, d.get("add"), d.get("tls") or "")
        if t:
            out["tls"] = t
        tr = transport_of(q)
        if tr:
            out["transport"] = tr
        return d.get("ps") or d.get("add"), "vmess", d.get("add"), out
    u = urlparse(line)
    name = unquote(u.fragment or "") or u.hostname
    q = parse_qs(u.query)
    if scheme == "vless":
        out = {"type": "vless", "server": u.hostname, "server_port": u.port, "uuid": unquote(u.username or "")}
        if q1(q, "flow"):
            out["flow"] = q1(q, "flow")
        t = tls_of(q, u.hostname, q1(q, "security"))
        if t:
            out["tls"] = t
        tr = transport_of(q)
        if tr:
            out["transport"] = tr
        return name, "vless", u.hostname, out
    if scheme == "trojan":
        out = {"type": "trojan", "server": u.hostname, "server_port": u.port, "password": unquote(u.username or "")}
        out["tls"] = tls_of(q, u.hostname, q1(q, "security", "tls") or "tls") or {"enabled": True, "server_name": u.hostname}
        tr = transport_of(q)
        if tr:
            out["transport"] = tr
        return name, "trojan", u.hostname, out
    if scheme in ("hysteria2", "hy2"):
        out = {"type": "hysteria2", "server": u.hostname, "server_port": u.port, "password": unquote(u.username or ""),
               "tls": {"enabled": True, "server_name": q1(q, "sni") or u.hostname, **({"insecure": True} if q1(q, "insecure") in ("1", "true") else {})}}
        return name, "hysteria2", u.hostname, out
    if scheme == "ss":
        body = line.split("://", 1)[1].split("#", 1)[0]
        if "@" in body:
            userinfo, hostport = body.rsplit("@", 1)
            try:
                method, pw = b64(unquote(userinfo)).split(":", 1)
            except Exception:
                method, pw = unquote(userinfo).split(":", 1)
        else:
            dec = b64(body.split("?", 1)[0])
            method_pw, hostport = dec.rsplit("@", 1)
            method, pw = method_pw.split(":", 1)
        host, port = hostport.split("?", 1)[0].rsplit(":", 1)
        out = {"type": "shadowsocks", "server": host.strip("[]"), "server_port": int(port), "method": method, "password": pw}
        return name, "ss", host, out
    return None


def nodes(raw):
    out = []
    for line in lines_of(raw):
        try:
            r = parse(line)
        except Exception:
            r = None
        if r and r[3].get("server") and r[3].get("server_port"):
            out.append(r)
    return out


def config(outbound, port):
    ob = dict(outbound, tag="home")
    return {
        "log": {"level": "warn"},
        "inbounds": [{"type": "mixed", "tag": "in", "listen": "127.0.0.1", "listen_port": port}],
        "outbounds": [ob, {"type": "direct", "tag": "direct"}],
        "route": {"final": "home"},
    }


if __name__ == "__main__":
    cmd, path = sys.argv[1], sys.argv[2]
    raw = open(path, encoding="utf-8", errors="replace").read()
    ns = nodes(raw)
    if cmd == "list":
        for i, (name, typ, host, _) in enumerate(ns, 1):
            print(f"{i}\t{name}\t{typ}\t{host}")
        sys.exit(0 if ns else 2)
    if cmd == "config":
        i = int(sys.argv[3]) - 1
        port = int(sys.argv[4])
        if not 0 <= i < len(ns):
            sys.exit(3)
        print(json.dumps(config(ns[i][3], port), ensure_ascii=False, indent=1))
PYT
chmod 755 "$LAUNCH_DIR"; chmod 644 "$LAUNCH_DIR/litot_app.py" "$LAUNCH_DIR/proxy_tool.py"

cat > /etc/systemd/system/$UNIT.service <<UNITF
[Unit]
Description=LiToT Screening Room
After=network.target

[Service]
User=cinema
WorkingDirectory=$DIR
ExecStart=$DIR/.venv/bin/python $LAUNCH_DIR/litot_app.py
ExecStopPost=+$BIN clean
Restart=on-failure
UMask=0027

[Install]
WantedBy=multi-user.target
UNITF

# 每天清理一次
cat > /etc/systemd/system/litot-screening-clean.service <<'UNITF'
[Unit]
Description=LiToT Screening Room cleanup

[Service]
Type=oneshot
ExecStart=/usr/local/bin/litot-screening clean
UNITF
cat > /etc/systemd/system/litot-screening-clean.timer <<'UNITF'
[Unit]
Description=Daily cleanup for LiToT Screening Room

[Timer]
OnCalendar=*-*-* 04:20:00
RandomizedDelaySec=30m
Persistent=true

[Install]
WantedBy=timers.target
UNITF
mkdir -p /etc/systemd/journald.conf.d
printf '[Journal]\nSystemMaxUse=200M\n' > /etc/systemd/journald.conf.d/litot-screening.conf
systemctl restart systemd-journald 2>/dev/null || true

# 自己复制一份到系统里，之后 stop / start / uninstall 不用再下载
[ "$SELF" = "$BIN" ] || cp "$SELF" "$BIN"
chmod 755 "$BIN"

systemctl daemon-reload
systemctl enable --now litot-screening-clean.timer >/dev/null 2>&1
systemctl enable --now "$UNIT" >/dev/null 2>&1
systemctl restart "$UNIT"

# Caddy：只有 LiToT 专用入口（路径口令 + 跨站许可），其他路径一律 404
if [ -s "$CF" ] && ! grep -q 'LiToT Screening Room' "$CF" && ! grep -q '^:80' "$CF"; then
  cp "$CF" "$CF.bak-$(date +%Y%m%d%H%M%S)"
  say "原来的 Caddyfile 已备份为 $CF.bak-…（彻底删除时会换回去）"
fi
cat > "$CF" <<CADDY
# LiToT Screening Room（由安装脚本生成；重新运行会覆盖，彻底删除时还原）
$DOMAIN {
	handle_path /litot-$TOKEN/* {
		header Access-Control-Allow-Origin "https://litot.top"
		header Access-Control-Allow-Methods "GET, POST, OPTIONS"
		header Access-Control-Allow-Headers "Content-Type, X-Cinema, X-Title, X-Name, Range"
		header Access-Control-Expose-Headers "Content-Range, Accept-Ranges, Content-Length"
		@preflight method OPTIONS
		respond @preflight 204
		reverse_proxy 127.0.0.1:8770 {
			header_up Origin https://$DOMAIN
			flush_interval -1
		}
	}
	handle {
		respond 404
	}
}
CADDY
systemctl enable --now caddy >/dev/null 2>&1
systemctl reload caddy 2>/dev/null || systemctl restart caddy

save_conf

say "检查 https 证书和入口（第一次要申请证书，最多等 90 秒）…"
HTTPS=0
for i in $(seq 1 30); do if https_ok; then HTTPS=1; break; fi; sleep 3; done
if curl -fsS -m 5 http://127.0.0.1:8770/cinema-api/space >/dev/null; then OK=1; else OK=0; fi

say "装好了。"
echo
echo "  在 LiToT「一起看 → 菜单 → Screening Room」里填这个地址："
echo
printf '      \033[1mhttps://%s/litot-%s\033[0m\n' "$DOMAIN" "$TOKEN"
echo
echo "  上传 / 删除片子、扫码登录 B 站，都在 LiToT 的一起看里做；服务器上没有网页。"
echo "  片库里的片子 $FILM_KEEP_DAYS 天后自动删除；每天自动清理缓存。"
echo "  忘了地址：litot-screening status　地址泄露：litot-screening reset-key　连不上：litot-screening check"
echo "  以后：litot-screening stop（暂停）/ start（恢复）/ uninstall（彻底删除）"
echo
echo "  这个地址等于钥匙：只自己用，不要发给别人、不要截图发群。"
[ "$OK" = 1 ] || echo "  注意：放映服务还没响应，过一分钟后运行 litot-screening check。"
if [ "$HTTPS" = 1 ]; then echo "  https 已就绪，可以去 LiToT 连接了。"; else
  echo "  注意：https 证书还没申请下来。常见原因是服务商控制台的防火墙 / 安全组没放行 80 和 443 端口。"
  echo "        放行后等一分钟，运行 litot-screening check 确认；地址不变，不用重新安装。"; fi
