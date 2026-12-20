import{I as e,M as t,N as n,U as r,d as i,f as a,h as o,it as s,ut as c}from"./framework.CHZQg0q6.js";import{t as l}from"./theme.B9wgLZ3O.js";import"./chunks/vue-i18n.DSgmGhMM.js";import{i as u,r as d}from"./chunks/vue-router.DDXM-DJw.js";var f={__name:`assembly`,setup(f,{expose:p}){let m=s(JSON.parse(`{"title":"1.汇编初步","description":"","frontmatter":{"title":"1.汇编初步","categories":["笔记"],"tags":["学习笔记","汇编"],"draft":false,"slug":"56","date":"2021-03-10 15:26:00","updated":"2021-03-10 15:26:00"},"headers":[{"level":2,"title":"汇编初步","slug":"汇编初步","link":"#汇编初步","children":[{"level":3,"title":"机器指令","slug":"机器指令","link":"#机器指令","children":[]},{"level":3,"title":"通用寄存器","slug":"通用寄存器","link":"#通用寄存器","children":[]},{"level":3,"title":"AT&T汇编代码","slug":"at-t汇编代码","link":"#at-t汇编代码","children":[{"level":4,"title":"汇编示例","slug":"汇编示例","link":"#汇编示例","children":[{"level":5,"title":"Tip：gcc编译","slug":"tip-gcc编译","link":"#tip-gcc编译","children":[]},{"level":5,"title":"Tip：gdb调试相关","slug":"tip-gdb调试相关","link":"#tip-gdb调试相关","children":[]},{"level":5,"title":"Tip：objdump反汇编","slug":"tip-objdump反汇编","link":"#tip-objdump反汇编","children":[]}]},{"level":4,"title":"数据传送","slug":"数据传送","link":"#数据传送","children":[]},{"level":4,"title":"寻址方式","slug":"寻址方式","link":"#寻址方式","children":[]},{"level":4,"title":"lea指令","slug":"lea指令","link":"#lea指令","children":[]},{"level":4,"title":"栈","slug":"栈","link":"#栈","children":[]}]}]}],"relativePath":"pages/posts/assembly.md"}`)),h=u(),g=d(),_=Object.assign(g.meta.frontmatter||{},m.value?.frontmatter||{});return h.currentRoute.value.data=m.value,n(`valaxy:frontmatter`,_),globalThis.$frontmatter=_,p({frontmatter:{title:`1.汇编初步`,categories:[`笔记`],tags:[`学习笔记`,`汇编`],draft:!1,slug:`56`,date:`2021-03-10 15:26:00`,updated:`2021-03-10 15:26:00`}}),(n,s)=>{let u=l;return t(),a(u,{frontmatter:c(_)},{"main-content-md":r(()=>[...s[0]||=[i(`h1`,{id:`_2020-2021-2-计算机系统`,tabindex:`-1`},[o(`2020-2021-2 计算机系统 `),i(`a`,{class:`header-anchor`,href:`#_2020-2021-2-计算机系统`,"aria-label":`Permalink to "2020-2021-2 计算机系统"`},`​`)],-1),i(`p`,null,`2020-2021学年第二学期 计算机系统`,-1),i(`p`,null,`基于32位系统`,-1),i(`p`,null,`随上课进度更新`,-1),i(`h2`,{id:`汇编初步`,tabindex:`-1`},[o(`汇编初步 `),i(`a`,{class:`header-anchor`,href:`#汇编初步`,"aria-label":`Permalink to "汇编初步"`},`​`)],-1),i(`h3`,{id:`机器指令`,tabindex:`-1`},[o(`机器指令 `),i(`a`,{class:`header-anchor`,href:`#机器指令`,"aria-label":`Permalink to "机器指令"`},`​`)],-1),i(`div`,{class:`language-txt`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`txt`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,null,`00000000 <_start>:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`   0:   90`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`   1:   ……`)])])]),i(`button`,{class:`code-block-unfold-btn`})],-1),i(`p`,null,`地址：指令数`,-1),i(`p`,null,`一行对应一条指令`,-1),i(`h3`,{id:`通用寄存器`,tabindex:`-1`},[o(`通用寄存器 `),i(`a`,{class:`header-anchor`,href:`#通用寄存器`,"aria-label":`Permalink to "通用寄存器"`},`​`)],-1),i(`table`,null,[i(`thead`,null,[i(`tr`,null,[i(`th`,{style:{"text-align":`center`}},`%eax`),i(`th`,{style:{"text-align":`center`}},`%ax`),i(`th`,{style:{"text-align":`center`}},`%ah`),i(`th`,{style:{"text-align":`center`}},`%al`)])]),i(`tbody`,null,[i(`tr`,null,[i(`td`,{style:{"text-align":`center`}},`31-0`),i(`td`,{style:{"text-align":`center`}},`15-0`),i(`td`,{style:{"text-align":`center`}},`15-8`),i(`td`,{style:{"text-align":`center`}},`7-0`)])])],-1),i(`p`,null,`（命名方式与发展过程相关）`,-1),i(`h3`,{id:`at-t汇编代码`,tabindex:`-1`},[o(`AT&T汇编代码 `),i(`a`,{class:`header-anchor`,href:`#at-t汇编代码`,"aria-label":`Permalink to "AT&T汇编代码"`},`​`)],-1),i(`div`,{class:`language-assembly`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`assembly`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,null,`格式：指令 源操作数,目的操作数`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`示例：movl $8,%eax0`)])])]),i(`button`,{class:`code-block-unfold-btn`})],-1),i(`ul`,null,[i(`li`,null,[o(`操作数 `),i(`ul`,null,[i(`li`,null,`立即数`),i(`li`,null,`寄存器`),i(`li`,null,`存储器`)])])],-1),i(`h4`,{id:`汇编示例`,tabindex:`-1`},[o(`汇编示例 `),i(`a`,{class:`header-anchor`,href:`#汇编示例`,"aria-label":`Permalink to "汇编示例"`},`​`)],-1),i(`div`,{class:`language-assembly`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`assembly`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,null,` .section .text`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,` .global _start`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,` _start:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`     nop`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`     mov $0x4, %eax`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`     sarl %eax`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`     movw $1, %bx`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`     movb $0xff65, %dh`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`     movl $13, %edx`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`     movl $1, %eax`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`     movl $0, %ebx`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`     int $0x80`)])])]),i(`button`,{class:`code-block-unfold-btn`})],-1),i(`h5`,{id:`tip-gcc编译`,tabindex:`-1`},[o(`Tip：gcc编译 `),i(`a`,{class:`header-anchor`,href:`#tip-gcc编译`,"aria-label":`Permalink to "Tip：gcc编译"`},`​`)],-1),i(`ul`,null,[i(`li`,null,[i(`p`,null,`预处理`),i(`p`,null,[i(`code`,null,`gcc -E main.c -o main.i`)])]),i(`li`,null,[i(`p`,null,`编译`),i(`p`,null,[i(`code`,null,`gcc -S main.i -o main.s`)])]),i(`li`,null,[i(`p`,null,`汇编`),i(`p`,null,[i(`code`,null,`gcc -c main.s -o main.o`)])]),i(`li`,null,[i(`p`,null,`链接`),i(`p`,null,[i(`code`,null,`gcc main.o -o main`)])])],-1),i(`h5`,{id:`tip-gdb调试相关`,tabindex:`-1`},[o(`Tip：gdb调试相关 `),i(`a`,{class:`header-anchor`,href:`#tip-gdb调试相关`,"aria-label":`Permalink to "Tip：gdb调试相关"`},`​`)],-1),i(`p`,null,[i(`a`,{href:`https://www.jianshu.com/p/589308dd36dc`,target:`_blank`,rel:`noreferrer`},`参考简书Adam_0的文章`)],-1),i(`ul`,null,[i(`li`,null,[i(`p`,null,`启动gdb`),i(`div`,{class:`language-shell`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`shell`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`gdb`),i(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` xxx`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`可以通过--silent、-q和--quiet选项取消输出免责条款`)])])]),i(`button`,{class:`code-block-unfold-btn`})])]),i(`li`,null,[i(`p`,null,`常用命令`),i(`div`,{class:`language-txt`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`txt`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,null,`编译程序时需要加上-g，之后才能用gdb进行调试：gcc -g main.c -o main`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`gdb中命令：`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`回车键：重复上一命令`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）help：查看命令帮助，具体命令查询在gdb中输入help + 命令，简写h`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）run：重新开始运行文件（run-text：加载文本文件，run-bin：加载二进制文件），简写r`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）start：单步执行，运行程序，停在第一执行语句`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）list：查看原代码（list-n,从第n行开始查看代码。list+ 函数名：查看具体函数），简写l`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）set：设置变量的值`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）next：单步调试（逐过程，函数直接执行），简写n`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）step：单步调试（逐语句：跳入自定义函数内部执行），简写s`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）backtrace：查看函数的调用的栈帧和层级关系，简写bt`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）frame：切换函数的栈帧，简写f`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）info：查看函数内部局部变量的数值，简写i`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）finish：结束当前函数，返回到函数调用点`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）continue：继续运行，简写c`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）print：打印值及地址，简写p`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）quit：退出gdb，简写q`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）break+num：在第num行设置断点，简写b`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）info breakpoints：查看当前设置的所有断点`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）delete breakpoints num：删除第num个断点，简写d`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）display：追踪查看具体变量值`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）undisplay：取消追踪观察变量`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）watch：被设置观察点的变量发生修改时，打印显示`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）i watch：显示观察点`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）enable breakpoints：启用断点`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）disable breakpoints：禁用断点`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）x：查看内存x/20xw 显示20个单元，16进制，4字节每单元`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）run argv[1] argv[2]：调试时命令行传参`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`（gdb）set follow-fork-mode child#Makefile项目管理：选择跟踪父子进程（fork()）`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`core文件：先用$ ulimit -c 1024 开启core，当程序出错会自动生成core文件。调试时 gdb a.out core`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`ctrl+c：退出输入`)])])]),i(`button`,{class:`code-block-unfold-btn`})])]),i(`li`,null,[i(`p`,null,`gdb的examine命令：`),i(`div`,{class:`language-txt`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`txt`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,null,`x/<n/f/u>  <addr>`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`n:是正整数，表示需要显示的内存单元的个数，即从当前地址向后显示n个内存单元的内容，`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`一个内存单元的大小由第三个参数u定义。`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,` f:表示addr指向的内存内容的输出格式，s对应输出字符串，此处需特别注意输出整型数据的格式：`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  x 按十六进制格式显示变量；`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  d 按十进制格式显示变量；`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  u 按十进制格式显示无符号整型；`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  o 按八进制格式显示变量；`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  t 按二进制格式显示变量；`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  a 按十六进制格式显示变量；`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  c 按字符格式显示变量；`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  f 按浮点数格式显示变量。`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`u:就是指以多少个字节作为一个内存单元-unit,默认为4。u还可以用被一些字符表示:`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`  如b=1 byte, h=2 bytes,w=4 bytes,g=8 bytes。`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`<addr>:表示内存地址。`)])])]),i(`button`,{class:`code-block-unfold-btn`})])])],-1),i(`h5`,{id:`tip-objdump反汇编`,tabindex:`-1`},[o(`Tip：objdump反汇编 `),i(`a`,{class:`header-anchor`,href:`#tip-objdump反汇编`,"aria-label":`Permalink to "Tip：objdump反汇编"`},`​`)],-1),i(`div`,{class:`language-shell`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`shell`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`objdump`),i(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},` -d`),i(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` xxx`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`将代码段反汇编`)])])]),i(`button`,{class:`code-block-unfold-btn`})],-1),i(`p`,null,[i(`a`,{href:`https://blog.csdn.net/wwchao2012/article/details/79980514`,target:`_blank`,rel:`noreferrer`},`可参考这篇文章`)],-1),i(`h4`,{id:`数据传送`,tabindex:`-1`},[o(`数据传送 `),i(`a`,{class:`header-anchor`,href:`#数据传送`,"aria-label":`Permalink to "数据传送"`},`​`)],-1),i(`ul`,null,[i(`li`,null,`movl 32位 (4字节)`),i(`li`,null,`movw 16位`),i(`li`,null,`movb 8位`)],-1),i(`h4`,{id:`寻址方式`,tabindex:`-1`},[o(`寻址方式 `),i(`a`,{class:`header-anchor`,href:`#寻址方式`,"aria-label":`Permalink to "寻址方式"`},`​`)],-1),i(`ul`,null,[i(`li`,null,[i(`p`,null,`立即数寻址`),i(`div`,{class:`language-assambly`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`assambly`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,null,`movl $1,%eax`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`将1传给%eax`)])])]),i(`button`,{class:`code-block-unfold-btn`})])]),i(`li`,null,[i(`p`,null,`寄存器寻址`),i(`div`,{class:`language-assembly`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`assembly`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,null,`movl %ebx,%eax`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`将%ebx的内容传给%eax`)])])]),i(`button`,{class:`code-block-unfold-btn`})])]),i(`li`,null,[i(`p`,null,`绝对寻址`),i(`div`,{class:`language-assembly`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`assembly`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,null,"movl 0x08048054,%eax`")]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`以地址0x08048054访问内存，将对应内容传给%eax`)])])]),i(`button`,{class:`code-block-unfold-btn`})])]),i(`li`,null,[i(`p`,null,`间接寻址`),i(`div`,{class:`language-assembly`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`assembly`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,null,`movl (%ebx),%eax`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`以%ebx的内容作为地址访问内存，将内存对应内容传给%eax`)])])]),i(`button`,{class:`code-block-unfold-btn`})])]),i(`li`,null,[i(`p`,null,`基址偏移量寻址`),i(`div`,{class:`language-assembly`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`assembly`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,null,`0x8(%ebx),%eax`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`%ebx的内容+8作为地址`)])])]),i(`button`,{class:`code-block-unfold-btn`})])]),i(`li`,null,[i(`p`,null,`变址寻址`),i(`div`,{class:`language-assembly`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`assembly`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,null,`(%ebx,%edx),%eax`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`%ebx、%edx内容相加作为地址`)])])]),i(`button`,{class:`code-block-unfold-btn`})])]),i(`li`,null,[i(`p`,null,`变址基址寻址`),i(`div`,{class:`language-assembly`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`assembly`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,null,`movl 0x8(%ebx,%edx),%eax`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`%ebx、%edx内容相加再+8作为地址`)])])]),i(`button`,{class:`code-block-unfold-btn`})])]),i(`li`,null,[i(`p`,null,`比例变址寻址`),i(`div`,{class:`language-assembly`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`assembly`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,null,`(%ebx,%ecx,0x2),%eax`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`%ecx、0x2相乘再与%ebx相加作为地址`)])])]),i(`button`,{class:`code-block-unfold-btn`})])]),i(`li`,null,[i(`p`,null,`比例变址基址寻址`),i(`div`,{class:`language-assembly`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`assembly`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,null,`movl 0x8(%ebx,%ecx,0x2),%eax`)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`%ecx、0x2相乘再与%ebx相加，再加8作为地址`)])])]),i(`button`,{class:`code-block-unfold-btn`})])]),i(`li`,null,[i(`p`,null,`总结`),i(`div`,{class:`language-assembly`},[i(`button`,{title:`Copy code`,class:`copy`}),i(`span`,{class:`lang`},`assembly`),i(`pre`,{class:`shiki shiki-themes github-light github-dark vp-code`},[i(`code`,{"v-pre":``},[i(`span`,{class:`line`},[i(`span`,null,`D(rb, ri, S) `)]),o(`
`),i(`span`,{class:`line`},[i(`span`)]),o(`
`),i(`span`,{class:`line`},[i(`span`,null,`mem[Reg[rb]+Reg[ri]*S+D]`)])])]),i(`button`,{class:`code-block-unfold-btn`})])])],-1),i(`h4`,{id:`lea指令`,tabindex:`-1`},[o(`lea指令 `),i(`a`,{class:`header-anchor`,href:`#lea指令`,"aria-label":`Permalink to "lea指令"`},`​`)],-1),i(`p`,null,`lea：Load Effective Address`,-1),i(`p`,null,`可以用来将一个内存地址直接赋给目的操作数`,-1),i(`h4`,{id:`栈`,tabindex:`-1`},[o(`栈 `),i(`a`,{class:`header-anchor`,href:`#栈`,"aria-label":`Permalink to "栈"`},`​`)],-1),i(`p`,null,`先进后出；`,-1),i(`p`,null,`向“下”（低地址方向）增长；`,-1),i(`p`,null,`栈顶指针保存在%esp中 指示最新的数据；`,-1),i(`p`,null,`P115`,-1)]]),main:r(()=>[e(n.$slots,`main`)]),"main-header":r(()=>[e(n.$slots,`main-header`)]),"main-header-after":r(()=>[e(n.$slots,`main-header-after`)]),"main-nav":r(()=>[e(n.$slots,`main-nav`)]),"main-content-before":r(()=>[e(n.$slots,`main-content-before`)]),"main-content":r(()=>[e(n.$slots,`main-content`)]),"main-content-after":r(()=>[e(n.$slots,`main-content-after`)]),"main-nav-before":r(()=>[e(n.$slots,`main-nav-before`)]),"main-nav-after":r(()=>[e(n.$slots,`main-nav-after`)]),comment:r(()=>[e(n.$slots,`comment`)]),footer:r(()=>[e(n.$slots,`footer`)]),aside:r(()=>[e(n.$slots,`aside`)]),"aside-custom":r(()=>[e(n.$slots,`aside-custom`)]),default:r(()=>[e(n.$slots,`default`)]),_:3},8,[`frontmatter`])}}};export{f as default};