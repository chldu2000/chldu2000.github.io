import{I as e,M as t,N as n,U as r,d as i,f as a,h as o,it as s,p as c,ut as l}from"./framework.CHZQg0q6.js";import{t as u}from"./theme.B9wgLZ3O.js";import"./chunks/vue-i18n.DSgmGhMM.js";import{i as d,r as f}from"./chunks/vue-router.DDXM-DJw.js";var p={__name:`i3wm_config_backup`,setup(p,{expose:m}){let h=s(JSON.parse(`{"title":"i3wm配置备份","description":"","frontmatter":{"title":"i3wm配置备份","categories":["笔记"],"tags":["i3wm"],"draft":false,"slug":"59","date":"2021-04-09 22:43:00","updated":"2021-04-09 22:43:00","excerpt_type":"html"},"headers":[{"level":2,"title":"i3wm配置","slug":"i3wm配置","link":"#i3wm配置","children":[]},{"level":2,"title":"~/.config/i3/config","slug":"config-i3-config","link":"#config-i3-config","children":[]},{"level":2,"title":"~/.config/alacritty/alacritty.yml","slug":"config-alacritty-alacritty-yml","link":"#config-alacritty-alacritty-yml","children":[]},{"level":2,"title":"/etc/X11/xorg.conf.d/90-touchpad.conf","slug":"etc-x11-xorg-conf-d-90-touchpad-conf","link":"#etc-x11-xorg-conf-d-90-touchpad-conf","children":[]},{"level":2,"title":"/etc/i3status.conf","slug":"etc-i3status-conf","link":"#etc-i3status-conf","children":[]}],"relativePath":"pages/posts/i3wm_config_backup.md"}`)),g=d(),_=f(),v=Object.assign(_.meta.frontmatter||{},h.value?.frontmatter||{});return g.currentRoute.value.data=h.value,n(`valaxy:frontmatter`,v),globalThis.$frontmatter=v,m({frontmatter:{title:`i3wm配置备份`,categories:[`笔记`],tags:[`i3wm`],draft:!1,slug:`59`,date:`2021-04-09 22:43:00`,updated:`2021-04-09 22:43:00`,excerpt_type:`html`}}),(n,s)=>{let d=u;return t(),a(d,{frontmatter:l(v)},{"main-content-md":r(()=>[s[0]||=i(`h2`,{id:`i3wm配置`,tabindex:`-1`},[o(`i3wm配置 `),i(`a`,{class:`header-anchor`,href:`#i3wm配置`,"aria-label":`Permalink to "i3wm配置"`},`​`)],-1),s[1]||=i(`blockquote`,null,[i(`p`,null,`i3wm的配置备份，基本只写了非默认的部分。`)],-1),c(` more `),s[2]||=i(`h2`,{id:`config-i3-config`,tabindex:`-1`},[o(`~/.config/i3/config `),i(`a`,{class:`header-anchor`,href:`#config-i3-config`,"aria-label":`Permalink to "~/.config/i3/config"`},`​`)],-1),s[3]||=i(`div`,{class:`language-txt`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`txt`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,null,`# mod键为win键`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`set $mod Mod4`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`gaps inner 5`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`# 设置i3窗口间的空隙大小，单位是像素。`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`new_window 1pixel`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`# 设置新的窗口的边界宽度，效果是不显示窗口的title。`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`new_float 1pixel`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`# 新的浮动窗口的边界宽度，同上。`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`smart_borders on`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`# 在只有一个窗口的情况下自动最大化当前的窗口，不处理窗口的Gap。`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`# 电源管理`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`exec --no-startup-id xfce4-power-manager`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`#登录时 启用窗口透明`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`exec_always --no-startup-id picom -b`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`#exec_always --no-startup-id ibus-daemon -dr`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`# fcitx5输入法`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`exec_always --no-startup-id fcitx5`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`#自动平铺`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`exec_always --no-startup-id autotiling`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`#随机壁纸`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`exec --no-startup-id feh --randomize --bg-fill ~/Pictures/Wallpapers`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`font pango:DejaVu Sans Mono 10`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`# start a terminal : alacritty`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`bindsym $mod+Return exec alacritty`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`# 应用菜单改为rofi`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`bindsym $mod+d exec --no-startup-id rofi -show drun`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`# Start i3bar to display a workspace bar (plus the system information i3status`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`# finds out, if available)`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`bar {`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        status_command i3status`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        position top`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`}`)])])]),i(`button`,{class:`code-block-unfold-btn`})],-1),s[4]||=i(`h2`,{id:`config-alacritty-alacritty-yml`,tabindex:`-1`},[o(`~/.config/alacritty/alacritty.yml `),i(`a`,{class:`header-anchor`,href:`#config-alacritty-alacritty-yml`,"aria-label":`Permalink to "~/.config/alacritty/alacritty.yml"`},`​`)],-1),s[5]||=i(`div`,{class:`language-txt`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`txt`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,null,`# KDE Breeze (Ported from Konsole)`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`colors:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  # Default colors`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  primary:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    background: '#232627'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    foreground: '#fcfcfc'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    dim_foreground: '#eff0f1'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    bright_foreground: '#ffffff'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    dim_background: '#31363b'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    bright_background: '#000000'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  # Normal colors`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  normal:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    black: '#232627'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    red: '#ed1515'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    green: '#11d116'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    yellow: '#f67400'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    blue: '#1d99f3'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    magenta: '#9b59b6'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    cyan: '#1abc9c'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    white: '#fcfcfc'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  # Bright colors`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  bright:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    black: '#7f8c8d'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    red: '#c0392b'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    green: '#1cdc9a'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    yellow: '#fdbc4b'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    blue: '#3daee9'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    magenta: '#8e44ad'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    cyan: '#16a085'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    white: '#ffffff'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  # Dim colors`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  dim:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    black: '#31363b'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    red: '#783228'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    green: '#17a262'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    yellow: '#b65619'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    blue: '#1b668f'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    magenta: '#614a73'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    cyan: '#186c60'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    white: '#63686d'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`background_opacity: 0.90`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`# 设置字体`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`font:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  normal:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    family: "Hack Nerd Font"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    style: Regular`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  bold:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    family: "Hack Nerd Font"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    style: Bold`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  italic:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    family: "Hack Nerd Font"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    style: Italic`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  bold_italic:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    family: "Hack Nerd Font"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    style: Bold Italic`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  # 字大小`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  size: 8.0`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  offset:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    x: 0`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    y: 0`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  glyph_offset:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    x: 0`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    y: 0`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`window:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  padding:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    x: 2`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`    y: 2`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`scrolling:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`# 回滚缓冲区中的最大行数,指定“0”将禁用滚动。`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  history: 10000`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  # 滚动行数`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  multiplier: 10`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`# 如果为‘true’，则使用亮色变体绘制粗体文本。`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`draw_bold_text_with_bright_colors: true`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`selection:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  semantic_escape_chars: ',│\`|:"'' ()[]{}<>'`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  save_to_clipboard: true`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`live_config_reload: true`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`# 解决ssh之后不能正确识别终端类型的问题`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`env:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  TERM: xterm-256color`)])])]),i(`button`,{class:`code-block-unfold-btn`})],-1),s[6]||=i(`h2`,{id:`etc-x11-xorg-conf-d-90-touchpad-conf`,tabindex:`-1`},[o(`/etc/X11/xorg.conf.d/90-touchpad.conf `),i(`a`,{class:`header-anchor`,href:`#etc-x11-xorg-conf-d-90-touchpad-conf`,"aria-label":`Permalink to "/etc/X11/xorg.conf.d/90-touchpad.conf"`},`​`)],-1),s[7]||=i(`div`,{class:`language-txt`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`txt`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,null,`Section "InputClass"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        Identifier "touchpad"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        MatchIsTouchpad "on"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        Driver "libinput"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        Option "Tapping" "on"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`	Option "NaturalScrolling" "on"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`EndSection`)])])]),i(`button`,{class:`code-block-unfold-btn`})],-1),s[8]||=i(`h2`,{id:`etc-i3status-conf`,tabindex:`-1`},[o(`/etc/i3status.conf `),i(`a`,{class:`header-anchor`,href:`#etc-i3status-conf`,"aria-label":`Permalink to "/etc/i3status.conf"`},`​`)],-1),s[9]||=i(`div`,{class:`language-txt`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`txt`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,null,`general {`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        colors = true`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        interval = 5`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`}`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`order += "wireless _first_"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`# order += "ethernet _first_"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`order += "volume master"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`order += "battery all"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`order += "disk /"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`order += "load"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`order += "memory"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`order += "tztime local"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`volume master {`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        format = "♪: %volume"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        format_muted = "♪: muted (%volume)"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        device = "default"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        mixer = "Master"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        mixer_idx = 0`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`}`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`wireless _first_ {`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        format_up = "W: (%quality at %essid)"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        format_down = "W: down"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`}`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`ethernet _first_ {`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        format_up = "E: %ip (%speed)"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        format_down = "E: down"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`}`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`battery all {`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        format = "%status %percentage %remaining"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        format_down = "No battery"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        status_chr = "⚡"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        status_bat = "🔋"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        status_unk = "?"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        status_full = "☻"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        path = "/sys/class/power_supply/BAT%d/uevent"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        low_threshold = 15`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`}`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`disk "/" {`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        format = "/ %avail free"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`}`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`load {`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        format = "Load %1min"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`}`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`memory {`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        format = "RAM %used | %available"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        threshold_degraded = "1G"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        format_degraded = "MEMORY < %available"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`}`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`tztime local {`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`        format = "%Y-%m-%d %H:%M"`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`}`)])])]),i(`button`,{class:`code-block-unfold-btn`})],-1)]),main:r(()=>[e(n.$slots,`main`)]),"main-header":r(()=>[e(n.$slots,`main-header`)]),"main-header-after":r(()=>[e(n.$slots,`main-header-after`)]),"main-nav":r(()=>[e(n.$slots,`main-nav`)]),"main-content-before":r(()=>[e(n.$slots,`main-content-before`)]),"main-content":r(()=>[e(n.$slots,`main-content`)]),"main-content-after":r(()=>[e(n.$slots,`main-content-after`)]),"main-nav-before":r(()=>[e(n.$slots,`main-nav-before`)]),"main-nav-after":r(()=>[e(n.$slots,`main-nav-after`)]),comment:r(()=>[e(n.$slots,`comment`)]),footer:r(()=>[e(n.$slots,`footer`)]),aside:r(()=>[e(n.$slots,`aside`)]),"aside-custom":r(()=>[e(n.$slots,`aside-custom`)]),default:r(()=>[e(n.$slots,`default`)]),_:3},8,[`frontmatter`])}}};export{p as default};