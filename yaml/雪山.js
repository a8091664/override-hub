function main(config) {
  const steamDirect = [
    // —— Steam 登录/CM：必须直连，让 Steam 看到中国 IP ——
    "DOMAIN-SUFFIX,cm.steampowered.com,DIRECT",
    "DOMAIN-SUFFIX,steamserver.net,DIRECT",
    "DOMAIN,steamcdn-a.akamaihd.net,DIRECT",
    // —— Steam 下载 CDN：直连 ——
    "DOMAIN-SUFFIX,steamcontent.com,DIRECT",
    "DOMAIN-SUFFIX,steamcontent.tnkjmec.com,DIRECT",
    "DOMAIN-SUFFIX,steamcontent.tnkjm.com,DIRECT",
    "DOMAIN-SUFFIX,steampipe.akamaized.net,DIRECT",
    "DOMAIN-SUFFIX,steampipe-partner.akamaized.net,DIRECT",
    "DOMAIN-SUFFIX,steamcdn-a.akamaihd.net,DIRECT",
    "DOMAIN-SUFFIX,steamvideo-a.akamaihd.net,DIRECT",
    "DOMAIN-SUFFIX,steambroadcast.akamaized.net,DIRECT",
    "DOMAIN-SUFFIX,steamusercontent-a.akamaihd.net,DIRECT",
    "DOMAIN-SUFFIX,st.dl.eccdnx.com,DIRECT",
    "DOMAIN-SUFFIX,st.dl.bscstorage.net,DIRECT",
    "DOMAIN-SUFFIX,st.dl.pinyuncloud.com,DIRECT",
    "DOMAIN-SUFFIX,dl.steam.clngaa.com,DIRECT",
    "DOMAIN-SUFFIX,dl.steam.ksyna.com,DIRECT",
    "DOMAIN-SUFFIX,cdn-ali.content.steamchina.com,DIRECT",
    "DOMAIN-SUFFIX,cdn-qc.content.steamchina.com,DIRECT",
    "DOMAIN-SUFFIX,cdn-ws.content.steamchina.com,DIRECT",
    "DOMAIN-SUFFIX,wmsjsteam.com,DIRECT",
    "DOMAIN-SUFFIX,steam.apac.qtlglb.com,DIRECT",
    "DOMAIN-SUFFIX,f3b7q2p3.ssl.hwcdn.net,DIRECT",
    // —— Steam 商店/社区页面：走代理（可以打开网页）——
    "DOMAIN-SUFFIX,store.steampowered.com,雪山·Link",
    "DOMAIN-SUFFIX,steamcommunity.com,雪山·Link",
    "DOMAIN-SUFFIX,steamstatic.com,雪山·Link",
    "DOMAIN-SUFFIX,steam-chat.com,雪山·Link",
    "DOMAIN-SUFFIX,s.team,雪山·Link",
    "DOMAIN-SUFFIX,valvesoftware.com,雪山·Link",
    // —— Epic Games：全部直连（国区开放，登录/领奖/下载均需中国 IP）——
    "DOMAIN-SUFFIX,epicgames.com,DIRECT",            // 商店、账号、启动器 API、下载 (download.epicgames.com 等)
    "DOMAIN-SUFFIX,epicgames.dev,DIRECT",            // Epic Online Services（游戏内服务/覆盖层）
    "DOMAIN-SUFFIX,epicgames.gallery,DIRECT",        // 商店图片 CDN
    "DOMAIN-SUFFIX,epicgames-download1.akamaized.net,DIRECT", // 下载 CDN（Akamai）
    "DOMAIN-SUFFIX,epicgames.chat,DIRECT",           // Epic 语音/聊天服务
    "DOMAIN-SUFFIX,epicgames.zone,DIRECT",           // 部分服务域名
    "DOMAIN-SUFFIX,unrealengine.com,DIRECT",         // 虚幻引擎/相关 CDN (cdn.unrealengine.com)
    "DOMAIN-KEYWORD,epicgames,DIRECT",               // 兜底：所有含 epicgames 的域名一律直连
    // —— 漫画站 ——
    "DOMAIN-SUFFIX,manhuagui.com,雪山·Link",
    "DOMAIN-SUFFIX,hamreus.com,雪山·Link",
    // —— 这里放需要直连的 ——
  ];
  config.rules = steamDirect.concat(config.rules || []);
  return config;
}
