/* =====================================================================
   C2C site content — edit here; every page reads from this file.
   Team program + location are confirmed from RobotEvents (Dec 2026).
   Live details (names, awards, events, skills) come from assets/robotevents.js,
   refreshed with:  python3 scripts/fetch_robotevents.py
   ===================================================================== */
window.C2C = {
  contact: { email:'info@c2crobotics.com',
    bayside:{ addr:'41-08 Bell Blvd, 2nd Floor', city:'Bayside, NY 11361', tel:'646-799-3980' },
    mineola:{ addr:'254 E Jericho Turnpike', city:'Mineola, NY 11501', tel:'516-899-8886' } },

  socials: {
    instagram:'https://www.instagram.com/c2crobotics/',
    facebook:'https://www.facebook.com/profile.php?id=100063715805638',
    x:'https://x.com/c2c_robotics',
    youtube:'https://www.youtube.com/channel/UCgZzPysyfr9m7b-pOD_6Yng' },

  /* TEAM ROSTERS. Full names are the owner's choice for rosters (awards name no students).
     This file is public: only add a student the owner has cleared. One entry per student:
       { id:'first-last', name:'First Last', seasons:[
           { season:'2025-26', team:'62880A', game:'Push Back', roles:['Captain','Driver'] },
           { season:'2024-25', team:'62880B', worlds:true } ] },
     roles (optional, never guess): Captain, Builder, Coder, Driver, Notebook, Member.
     worlds:true: the student went to Worlds that season (only needed if the team won nothing there).
     team:'' with program:'iq' for a season whose team number is unknown.
     Season awards are filled in automatically from that team's RobotEvents awards for that season. */
  members: [
    { id:'michael-leung', name:'Michael Leung', seasons:[
        { season:'2017-18', team:'', program:'iq', game:'Next Level' },
        { season:'2019-20', team:'65950A', game:'Squared Away' },
        { season:'2020-21', team:'65950A', game:'Rise Above' },
        { season:'2021-22', team:'62880A', game:'Tipping Point' },
        { season:'2022-23', team:'62880A', game:'Spin Up' },
        { season:'2023-24', team:'62880A', game:'Over Under' },
        { season:'2024-25', team:'62880C', game:'High Stakes' } ] },
    { id:'leo-dai', name:'Leo Dai', seasons:[
        { season:'2018-19', team:'62880A', game:'Turning Point' },
        { season:'2019-20', team:'62880A', game:'Tower Takeover' },
        { season:'2020-21', team:'62880A', game:'Change Up' },
        { season:'2021-22', team:'62880A', game:'Tipping Point' },
        { season:'2022-23', team:'62880A', game:'Spin Up' },
        { season:'2023-24', team:'62880A', game:'Over Under' } ] },
    { id:'vincent-yang', name:'Vincent Yang', seasons:[
        { season:'2018-19', team:'62880A', game:'Turning Point' },
        { season:'2019-20', team:'62880A', game:'Tower Takeover' },
        { season:'2020-21', team:'62880A', game:'Change Up' },
        { season:'2021-22', team:'62880A', game:'Tipping Point' },
        { season:'2022-23', team:'62880A', game:'Spin Up' },
        { season:'2023-24', team:'62880A', game:'Over Under' } ] },
    { id:'spencer-matijak', name:'Spencer Matijak', seasons:[
        { season:'2018-19', team:'62880A', game:'Turning Point' },
        { season:'2019-20', team:'62880A', game:'Tower Takeover' },
        { season:'2020-21', team:'62880A', game:'Change Up' },
        { season:'2021-22', team:'62880A', game:'Tipping Point' },
        { season:'2022-23', team:'62880A', game:'Spin Up' },
        { season:'2023-24', team:'62880A', game:'Over Under' } ] },
    { id:'tiffany-liang', name:'Tiffany Liang', seasons:[
        { season:'2018-19', team:'62880A', game:'Turning Point' } ] },
    { id:'jairus-bo', name:'Jairus Bo', seasons:[
        { season:'2018-19', team:'62880A', game:'Turning Point' },
        { season:'2019-20', team:'62880A', game:'Tower Takeover' } ] },
    { id:'aiden-tan', name:'Aiden Tan', seasons:[
        { season:'2019-20', team:'88288A', game:'Tower Takeover' },
        { season:'2020-21', team:'62880B', game:'Change Up' },
        { season:'2021-22', team:'62880A', game:'Tipping Point' } ] },
    { id:'daniel-zhang', name:'Daniel Zhang', seasons:[
        { season:'2019-20', team:'88288A', game:'Tower Takeover' } ] },
    { id:'samantha-tan', name:'Samantha Tan', seasons:[
        { season:'2019-20', team:'65950A', game:'Squared Away' },
        { season:'2020-21', team:'65950A', game:'Rise Above' },
        { season:'2021-22', team:'62880B', game:'Tipping Point' },
        { season:'2022-23', team:'62880A', game:'Spin Up' },
        { season:'2023-24', team:'62880C', game:'Over Under' } ] },
    { id:'kaitlyn-yau', name:'Kaitlyn Yau', seasons:[
        { season:'2019-20', team:'65950A', game:'Squared Away' },
        { season:'2020-21', team:'65950A', game:'Rise Above' },
        { season:'2021-22', team:'65950A', game:'Pitching In' },
        { season:'2022-23', team:'65950A', game:'Slapshot' },
        { season:'2023-24', team:'62880B', game:'Over Under' },
        { season:'2024-25', team:'62880A', game:'High Stakes' } ] },
    { id:'andrew-avakians', name:'Andrew Avakians', seasons:[
        { season:'2021-22', team:'62880B', game:'Tipping Point' } ] },
    { id:'kyle-yung', name:'Kyle Yung', seasons:[
        { season:'2021-22', team:'62880B', game:'Tipping Point' } ] },
    { id:'gary-han', name:'Gary Han', seasons:[
        { season:'2021-22', team:'62880B', game:'Tipping Point' } ] },
    { id:'jayden-zhang', name:'Jayden Zhang', seasons:[
        { season:'2021-22', team:'65950A', game:'Pitching In' },
        { season:'2022-23', team:'65950A', game:'Slapshot' },
        { season:'2023-24', team:'62880B', game:'Over Under' },
        { season:'2024-25', team:'62880A', game:'High Stakes' },
        { season:'2025-26', team:'62880C', game:'Push Back' },
        { season:'2026-27', team:'62880C', game:'Override' } ] },
    { id:'michael-xing', name:'Michael Xing', seasons:[
        { season:'2021-22', team:'65950A', game:'Pitching In' },
        { season:'2022-23', team:'65950A', game:'Slapshot' },
        { season:'2023-24', team:'62880B', game:'Over Under' },
        { season:'2024-25', team:'62880A', game:'High Stakes' } ] },
    { id:'max-lin', name:'Max Lin', seasons:[
        { season:'2021-22', team:'65950A', game:'Pitching In' },
        { season:'2022-23', team:'65950A', game:'Slapshot' },
        { season:'2023-24', team:'65950A', game:'Full Volume' },
        { season:'2024-25', team:'65950A', game:'Rapid Relay' },
        { season:'2025-26', team:'62880B', game:'Push Back' },
        { season:'2026-27', team:'62880D', game:'Override' } ] },
    { id:'zachary-yau', name:'Zachary Yau', seasons:[
        { season:'2021-22', team:'65950A', game:'Pitching In' },
        { season:'2022-23', team:'65950A', game:'Slapshot' },
        { season:'2023-24', team:'65950A', game:'Full Volume' },
        { season:'2024-25', team:'62880B', game:'High Stakes' } ] },
    { id:'william-li', name:'William Li', seasons:[
        { season:'2022-23', team:'62880B', game:'Spin Up' },
        { season:'2023-24', team:'62880B', game:'Over Under' } ] },
    { id:'brendon-xie', name:'Brendon Xie', seasons:[
        { season:'2022-23', team:'62880B', game:'Spin Up' } ] },
    { id:'claire-nguyen', name:'Claire Nguyen', seasons:[
        { season:'2022-23', team:'62880B', game:'Spin Up' } ] },
    { id:'tyler-chow', name:'Tyler Chow', seasons:[
        { season:'2022-23', team:'62880B', game:'Spin Up' },
        { season:'2023-24', team:'62880C', game:'Over Under' },
        { season:'2024-25', team:'62880C', game:'High Stakes' } ] },
    { id:'aston-wong', name:'Aston Wong', seasons:[
        { season:'2022-23', team:'65950B', game:'Slapshot' },
        { season:'2023-24', team:'65950A', game:'Full Volume' },
        { season:'2024-25', team:'65950A', game:'Rapid Relay' },
        { season:'2025-26', team:'62880B', game:'Push Back' },
        { season:'2026-27', team:'62880B', game:'Override' } ] },
    { id:'ethan-gao', name:'Ethan Gao', seasons:[
        { season:'2022-23', team:'65950B', game:'Slapshot' } ] },
    { id:'claire-lin', name:'Claire Lin', seasons:[
        { season:'2022-23', team:'65950B', game:'Slapshot' } ] },
    { id:'adrian-han', name:'Adrian Han', seasons:[
        { season:'2022-23', team:'65950B', game:'Slapshot' } ] },
    { id:'ivan-shi', name:'Ivan Shi', seasons:[
        { season:'2023-24', team:'62880A', game:'Over Under' } ] },
    { id:'issac-yang', name:'Issac Yang', seasons:[
        { season:'2023-24', team:'62880C', game:'Over Under' },
        { season:'2024-25', team:'62880C', game:'High Stakes' } ] },
    { id:'frankie-chong', name:'Frankie Chong', seasons:[
        { season:'2023-24', team:'62880C', game:'Over Under' },
        { season:'2024-25', team:'62880C', game:'High Stakes' },
        { season:'2025-26', team:'62880C', game:'Push Back' } ] },
    { id:'anthony-liu', name:'Anthony Liu', seasons:[
        { season:'2023-24', team:'62880C', game:'Over Under' },
        { season:'2024-25', team:'62880C', game:'High Stakes' },
        { season:'2025-26', team:'62880C', game:'Push Back' } ] },
    { id:'benson-zhang', name:'Benson Zhang', seasons:[
        { season:'2023-24', team:'62880C', game:'Over Under' },
        { season:'2024-25', team:'62880C', game:'High Stakes' } ] },
    { id:'nathaniel-wong', name:'Nathaniel Wong', seasons:[
        { season:'2023-24', team:'65950A', game:'Full Volume' },
        { season:'2024-25', team:'65950A', game:'Rapid Relay' },
        { season:'2025-26', team:'62880B', game:'Push Back' },
        { season:'2026-27', team:'62880B', game:'Override' } ] },
    { id:'hannah-zhang', name:'Hannah Zhang', seasons:[
        { season:'2023-24', team:'65950B', game:'Full Volume' },
        { season:'2024-25', team:'65950B', game:'Rapid Relay' },
        { season:'2025-26', team:'65950B', game:'Mix & Match' },
        { season:'2026-27', team:'65950B', game:'Level Up' } ] },
    { id:'luke-yang', name:'Luke Yang', seasons:[
        { season:'2023-24', team:'65950B', game:'Full Volume' },
        { season:'2024-25', team:'65950B', game:'Rapid Relay' },
        { season:'2025-26', team:'65950B', game:'Mix & Match' },
        { season:'2026-27', team:'65950B', game:'Level Up' } ] },
    { id:'eli-zhang', name:'Eli Zhang', seasons:[
        { season:'2023-24', team:'65950B', game:'Full Volume' },
        { season:'2024-25', team:'65950B', game:'Rapid Relay' },
        { season:'2025-26', team:'65950B', game:'Mix & Match' },
        { season:'2026-27', team:'65950B', game:'Level Up' } ] },
    { id:'vivien-pan', name:'Vivien Pan', seasons:[
        { season:'2023-24', team:'62880B', game:'Over Under' },
        { season:'2024-25', team:'62880D', game:'High Stakes' },
        { season:'2025-26', team:'62880C', game:'Push Back' } ] },
    { id:'ryan-jiang', name:'Ryan Jiang', seasons:[
        { season:'2026-27', team:'88288A', game:'Override' } ] },
    { id:'charlie-fong', name:'Charlie Fong', seasons:[
        { season:'2026-27', team:'88288A', game:'Override' } ] },
    /* TODO(owner): last name for Bowen */
    { id:'bowen', name:'Bowen', seasons:[
        { season:'2026-27', team:'88288A', game:'Override' } ] },
    { id:'ruby-chen', name:'Ruby Chen', seasons:[
        { season:'2026-27', team:'88288A', game:'Override' } ] },
    { id:'darwin-zhao', name:'Darwin Zhao', seasons:[
        { season:'2026-27', team:'62880E', game:'Override' } ] },
    { id:'brian-he', name:'Brian He', seasons:[
        { season:'2026-27', team:'62880E', game:'Override' } ] },
    { id:'vincent-hu', name:'Vincent Hu', seasons:[
        { season:'2026-27', team:'62880E', game:'Override' } ] },
    { id:'madeline-yam', name:'Madeline Yam', seasons:[
        { season:'2026-27', team:'62888X', program:'v5', game:'Override' } ] },
    /* TODO(owner): last name for Violet */
    { id:'violet', name:'Violet', seasons:[
        { season:'2026-27', team:'62888X', program:'v5', game:'Override' } ] },
    { id:'charlie-tang', name:'Charlie Tang', seasons:[
        { season:'2026-27', team:'62888X', program:'v5', game:'Override' } ] },
    { id:'charles-qian', name:'Charles Qian', seasons:[
        { season:'2026-27', team:'62888X', program:'v5', game:'Override' } ] },
    { id:'cameron-chin', name:'Cameron Chin', seasons:[
        { season:'2026-27', team:'65950A', game:'Level Up' } ] },
    { id:'nolan-kim', name:'Nolan Kim', seasons:[
        { season:'2026-27', team:'65950D', game:'Level Up' } ] },
    { id:'ethan-cheng', name:'Ethan Cheng', seasons:[
        { season:'2026-27', team:'65950D', game:'Level Up' } ] },
    { id:'lucas-huang', name:'Lucas Huang', seasons:[
        { season:'2026-27', team:'65950D', game:'Level Up' } ] },
    /* TODO(owner): last names for Leo, Chloe and Benjamin; confirm team number 65950Z (sent as "6595Z") */
    { id:'leo', name:'Leo', seasons:[
        { season:'2026-27', team:'65950Z', program:'iq', game:'Level Up' } ] },
    { id:'chloe', name:'Chloe', seasons:[
        { season:'2026-27', team:'65950Z', program:'iq', game:'Level Up' } ] },
    { id:'benjamin', name:'Benjamin', seasons:[
        { season:'2026-27', team:'65950Z', program:'iq', game:'Level Up' } ] },
    { id:'mandy-lin', name:'Mandy Lin', seasons:[
        { season:'2025-26', team:'62880A', game:'Push Back' },
        { season:'2026-27', team:'62880A', game:'Override' } ] },
    { id:'caley-chen', name:'Caley Chen', seasons:[
        { season:'2025-26', team:'62880A', game:'Push Back' },
        { season:'2026-27', team:'88288A', game:'Override' } ] },
    { id:'aaron-lu', name:'Aaron Lu', seasons:[
        { season:'2024-25', team:'62880B', game:'High Stakes' },
        { season:'2025-26', team:'62880A', game:'Push Back' },
        { season:'2026-27', team:'62880A', game:'Override' } ] },
    { id:'william-jin', name:'William Jin', seasons:[
        { season:'2024-25', team:'62880B', game:'High Stakes' },
        { season:'2025-26', team:'62880A', game:'Push Back' } ] },
    { id:'mason-kwan', name:'Mason Kwan', seasons:[
        { season:'2024-25', team:'62880B', game:'High Stakes' },
        { season:'2025-26', team:'62880A', game:'Push Back' } ] },
    { id:'carrie-zhang', name:'Carrie Zhang', seasons:[
        { season:'2025-26', team:'62880A', game:'Push Back' } ] },
    { id:'leian-hu', name:'Leian Hu', seasons:[
        { season:'2025-26', team:'62880B', game:'Push Back' },
        { season:'2026-27', team:'62880D', game:'Override' } ] },
    { id:'leo-ou', name:'Leo Ou', seasons:[
        { season:'2025-26', team:'62880B', game:'Push Back' } ] },
    { id:'ethan-chen', name:'Ethan Chen', seasons:[
        { season:'2025-26', team:'62880B', game:'Push Back' },
        { season:'2026-27', team:'62880D', game:'Override' } ] },
    { id:'kevin-zhang', name:'Kevin Zhang', seasons:[
        { season:'2025-26', team:'62880C', game:'Push Back' } ] },
    { id:'issac-chen', name:'Issac Chen', seasons:[
        { season:'2024-25', team:'62880D', game:'High Stakes' },
        { season:'2025-26', team:'62880C', game:'Push Back' } ] },
    { id:'derek-gao', name:'Derek Gao', seasons:[
        { season:'2024-25', team:'62880D', game:'High Stakes' },
        { season:'2025-26', team:'62880D', game:'Push Back' },
        { season:'2026-27', team:'62880C', game:'Override' } ] },
    { id:'queenie-chen', name:'Queenie Chen', seasons:[
        { season:'2024-25', team:'62880D', game:'High Stakes' },
        { season:'2025-26', team:'62880D', game:'Push Back' },
        { season:'2026-27', team:'62880A', game:'Override' } ] },
    { id:'raymond-huang', name:'Raymond Huang', seasons:[
        { season:'2025-26', team:'62880E', game:'Push Back' },
        { season:'2026-27', team:'62880D', game:'Override' } ] },
    { id:'henry-leslie', name:'Henry Leslie', seasons:[
        { season:'2025-26', team:'62880E', game:'Push Back' } ] },
    { id:'jayden-lin', name:'Jayden Lin', seasons:[
        { season:'2024-25', team:'65950A', game:'Rapid Relay' },
        { season:'2025-26', team:'65950A', game:'Mix & Match' },
        { season:'2026-27', team:'65950A', game:'Level Up' } ] },
    { id:'winston-xie', name:'Winston Xie', seasons:[
        { season:'2025-26', team:'65950A', game:'Mix & Match' },
        { season:'2026-27', team:'65950A', game:'Level Up' } ] },
    { id:'vincent-xu', name:'Vincent Xu', seasons:[
        { season:'2025-26', team:'65950A', game:'Mix & Match' },
        { season:'2026-27', team:'65950A', game:'Level Up' } ] },
    { id:'ryan-yuen', name:'Ryan Yuen', seasons:[
        { season:'2025-26', team:'65950C', game:'Mix & Match' },
        { season:'2026-27', team:'65950C', game:'Level Up' } ] },
    { id:'isaac-xu', name:'Isaac Xu', seasons:[
        { season:'2025-26', team:'65950C', game:'Mix & Match' },
        { season:'2026-27', team:'65950C', game:'Level Up' } ] },
    { id:'ella-pan', name:'Ella Pan', seasons:[
        { season:'2025-26', team:'65950C', game:'Mix & Match' },
        { season:'2026-27', team:'65950C', game:'Level Up' } ] },
    { id:'henry-hanbao-zhong', name:'Henry HanBao Zhong', seasons:[
        { season:'2026-27', team:'62880A', game:'Override' } ] },
    { id:'katherine-wang', name:'Katherine Wang', seasons:[
        { season:'2026-27', team:'62880A', game:'Override' } ] },
    { id:'jayden-wu', name:'Jayden Wu', seasons:[
        { season:'2026-27', team:'62880A', game:'Override' } ] },
    { id:'ethan-yao', name:'Ethan Yao', seasons:[
        { season:'2026-27', team:'62880B', game:'Override' } ] },
    { id:'roland-lee', name:'Roland Lee', seasons:[
        { season:'2026-27', team:'62880C', game:'Override' } ] },
    { id:'tiger-wei', name:'Tiger Wei', seasons:[
        { season:'2026-27', team:'62880C', game:'Override' } ] },
    { id:'leon-chu', name:'Leon Chu', seasons:[
        { season:'2026-27', team:'62880C', game:'Override' } ] },
    { id:'joson-chen', name:'Joson Chen', seasons:[
        { season:'2026-27', team:'62880D', game:'Override' } ] },
  ],

  /* Robot photo per team and season (start year) for the roster page. Robots only: no faces or names. */
  teamPhotos: {
    '62880A|2021':'assets/img/roster/62880a-2021-22.webp',
    '62880A|2022':'assets/img/roster/62880a-2022-23.webp',
    '62880A|2023':'assets/img/roster/62880a-2023-24.webp',
    '62880A|2025':'assets/img/roster/62880a-2025-26.webp',
    '62880A|2026':'assets/img/roster/62880a-2026-27.webp',
    '62880B|2021':'assets/img/roster/62880b-2021-22.webp',
    '62880B|2022':'assets/img/roster/62880b-2022-23.webp',
    '62880B|2025':'assets/img/roster/62880b-2025-26.webp',
    '62880C|2023':'assets/img/roster/62880c-2023-24.webp',
    '62880C|2025':'assets/img/roster/62880c-2025-26.webp',
    '62880C|2026':'assets/img/roster/62880c-2026-27.webp',
    '62880D|2025':'assets/img/roster/62880d-2025-26.webp',
    '62880D|2026':'assets/img/roster/62880d-2026-27.webp',
    '65950A|2021':'assets/img/roster/65950a-2021-22.webp',
    '65950B|2025':'assets/img/roster/65950b-2025-26.webp',
  },
  teamPhotoCredit: {
    '62880A|2021':'JHO Studio',
    '62880A|2022':'JHO Studio',
    '62880A|2023':'JHO Studio',
    '62880A|2026':'JHO Studio',
    '62880B|2021':'JHO Studio',
    '62880B|2022':'JHO Studio',
    '62880C|2023':'JHO Studio',
    '62880C|2026':'JHO Studio',
    '62880D|2025':'JHO Studio',
    '62880D|2026':'JHO Studio',
    '65950A|2021':'JHO Studio',
  },

  programs: [
    { id:'v5', name:'VEX V5', grades:'Grades 6–12', photo:'assets/img/gallery/md/worlds-hs-087.webp',
      teams:['62880A','62880B','62880C','62880D','62880E','88288A','88288Z'] },
    { id:'iq', name:'VEX IQ', grades:'Grades K–8', photo:'assets/img/gallery/md/worlds-iq-181.webp',
      teams:['65950A','65950B','65950C','65950D','8822Z'] },
    { id:'vexu', name:'VEX U', grades:'College', photo:'assets/img/gallery/md/worlds-ms-vexu-127.webp',
      teams:['OOPS','OOPS2'] },
  ],
  /* fallback if robotevents.js hasn't been generated; everything else is Bayside */
  locations: { '88288A':'Mineola','88288Z':'Mineola','8822Z':'Mineola' },

  /* Awards to leave off the whole site (lists and counts), even though RobotEvents reports them.
     An award is hidden only when team, title and event SKU all match. Kept here because
     assets/robotevents.js is generated and would bring a hand-deleted award back. */
  hiddenAwards: [
    { team:'62880A', title:'Tournament Semifinalists', sku:'RE-V5RC-26-4025' },
  ],

  /* Awards RobotEvents is missing. RobotEvents has NO awards recorded for the
     2019 and 2022 World Championships, so add any from those years here.
     tier: 'World' | 'State' | 'Signature' | 'Local'. Merged with the live data. */
  manualAwards: [
    { team:'62880B', title:'Design Award', tier:'World', program:'VEX V5', date:'2022-05-03',
      event:'2022 VEX Robotics World Championship - VEX Robotics Competition Middle School Event',
      sku:'RE-VRC-21-5434', season:'VRC 2021-2022: Tipping Point',
      url:'https://events.vex.com/robot-competitions/vex-robotics-competition/RE-VRC-21-5434.html' },
  ],

  sponsors: {
    primary: [
      { name:'Whimsy Tech Inc.', url:'https://www.whimsytech.net/',  logo:'assets/img/sponsors/whimsytech.webp' },
      { name:'Wisteria Arts',    url:'https://www.wisteriaarts.com/', logo:'assets/img/sponsors/wisteriaarts.webp' },
      { name:'JHO Studio',       url:'https://www.jhostudio.com/',                              logo:'assets/img/sponsors/jhostudio.svg' },
    ],
    supporting: [
      { name:'SolidWorks', logo:'assets/img/sponsors/solidworks.svg',   url:'https://www.solidworks.com/' },
      { name:'Onshape', logo:'assets/img/sponsors/onshape.svg',      url:'https://www.onshape.com/' },
      { name:'OnlineMetals', logo:'assets/img/sponsors/onlinemetals.svg', url:'https://www.onlinemetals.com/' },
      { name:'Polymaker', logo:'assets/img/sponsors/polymaker.svg',    url:'https://polymaker.com/' },
    ],
  },


  /* ALUMNI — the schools C2C alumni have gone on to. Just list the school names. */
  alumni: [
    { school:"Harvard University", zh:"哈佛大学" },
    { school:"Stanford University", zh:"斯坦福大学" },
    { school:"Johns Hopkins University", zh:"约翰斯·霍普金斯大学" },
    { school:"Northwestern University", zh:"西北大学" },
    { school:"University of Pennsylvania", zh:"宾夕法尼亚大学" },
    { school:"Cornell University", zh:"康奈尔大学" },
    { school:"Columbia University", zh:"哥伦比亚大学" },
    { school:"UC Berkeley", zh:"加州大学伯克利分校" },
    { school:"Rice University", zh:"莱斯大学" },
    { school:"Carnegie Mellon University", zh:"卡内基梅隆大学" },
    { school:"New York University", zh:"纽约大学" },
    { school:"Georgia Institute of Technology", zh:"佐治亚理工学院" },
    { school:"University of Illinois Urbana-Champaign", zh:"伊利诺伊大学厄巴纳-香槟分校" },
    { school:"Rutgers University", zh:"罗格斯大学" },
    { school:"Purdue University", zh:"普渡大学" },
    { school:"Rensselaer Polytechnic Institute", zh:"伦斯勒理工学院" },
    { school:"Stony Brook University", zh:"石溪大学" },
    { school:"Rochester Institute of Technology", zh:"罗切斯特理工学院" },
    { school:"Babson College", zh:"百森商学院" },
    { school:"Hunter College", zh:"亨特学院" },
  ],

  /* COACHES — add more coaches with the same shape as the entry below.
     photo is optional (e.g. 'assets/img/coaches/name.jpg'). */
  coaches: [
    /* Source for Kayla Ho: QNS, "Queens robotics school heads to international stage…", May 28 2025.
       Add a photo with photo:'assets/img/coaches/kayla-ho.jpg' if you like. */
    { name:'Kayla Ho', role:'Founder · Bayside lab', zhRole:'创始人 · Bayside 校区',
      bio:'Kayla Ho is an electrical engineer who discovered robotics in high school and kept competing through college, where she began coaching young teams. In 2019 she founded Coast 2 Coast Robotics. At the Bayside lab, Kayla coaches students from their first robot to competition day, teaching them to design, build and code like engineers.',
      zhBio:'Kayla Ho 是电气工程师，高中时与机器人结缘，大学期间继续参赛，并开始指导青少年战队。2019 年，她创办了 Coast 2 Coast Robotics。在 Bayside 校区，Kayla 带领学生从第一台机器人一直走到比赛日，教他们像工程师一样设计、搭建和编程。' },
    { name:'Issac Yang', role:'Coach · Mineola lab', zhRole:'教练 · Mineola 校区',
      bio:'Issac Yang has competed in VEX since 2019 as a longtime team captain, winning state championships and competing at the VEX World Championship. Issac began coaching in 2025, bringing years of competition experience to the classroom. At the Mineola lab, Issac coaches students from their first robot to competition day, teaching them to design, test and lead as a team.',
      zhBio:'Issac Yang 自 2019 年起参加 VEX 比赛，长期担任队长，曾夺得州冠军，并参加 VEX 世界锦标赛。Issac 于 2025 年开始执教，把多年的比赛经验带进课堂。在 Mineola 校区，Issac 带领学生从第一台机器人一直走到比赛日，教他们设计、测试并带领团队。' },
  ],

  /* OUTREACH & PRESS — real items only. kind is the small label. Add more with the same shape. */
  /* ANNOUNCEMENTS — one-line notices in the small strip under the home-page hero.
     The easy way is the portal admin page (Announcements card) once the portal is live.
     You can also add them here; each one disappears after its "until" date. zhText is optional.
     Example:
     { text:'No classes Dec 24 – Jan 1. Competition teams still practice Dec 28.',
       zhText:'12月24日至1月1日停课，竞赛队12月28日照常训练。', link:'calendar.html', until:'2027-01-02' },
     The strip also lists the next competitions C2C hosts, automatically. */
  announcements: [
  ],

  outreach: [
    /* Real items only, each with a public source. zh* fields are the Chinese text. */
    { kind:"Hosting", zhKind:"主办赛事", title:"Southern New York State Championships", zhTitle:"南纽约州锦标赛", text:"In March 2025 C2C co-hosted the VEX IQ and VEX V5 Southern New York State Championships with John F. Kennedy High School in Bellmore.", zhText:"2025年3月，C2C 与 Bellmore 的肯尼迪高中合作，共同主办了 VEX IQ 与 VEX V5 南纽约州锦标赛。", url:"https://qns.com/2025/05/queens-robotics-school/" },
    { kind:"Hosting", zhKind:"主办赛事", title:"Tournaments at P.S. 94, Little Neck", zhTitle:"P.S. 94 (Little Neck) 赛事", text:"C2C runs VEX IQ tournaments for local elementary and middle school teams at P.S. 94Q in Little Neck.", zhText:"C2C 在 Little Neck 的 P.S. 94Q 为本地小学和初中战队举办 VEX IQ 比赛。", url:"https://events.vex.com/robot-competitions/vex-iq-competition/RE-VIQRC-25-0026.html" },
    { kind:"Press · QNS", zhKind:"媒体 · QNS", title:"Queens robotics school heads to international stage", zhTitle:"皇后区机器人学校走上国际舞台", text:"May 28, 2025. C2C sweeps state titles and qualifies teams for the VEX Robotics World Championship in Dallas.", zhText:"2025年5月28日。C2C 横扫州冠军，多支战队晋级在达拉斯举行的 VEX 机器人世界锦标赛。", url:"https://qns.com/2025/05/queens-robotics-school/" },
    { kind:"Press · Vaughn College", zhKind:"媒体 · Vaughn College", title:"Tournament champions at Vaughn College", zhTitle:"Vaughn College 赛事冠军", text:"March 3, 2025. Coast 2 Coast Robotics was crowned tournament champion at the VEX V5 competition hosted by Vaughn College, with more than 45 teams.", zhText:"2025年3月3日。在 Vaughn College 主办、超过 45 支战队参加的 VEX V5 比赛中，Coast 2 Coast Robotics 获得赛事冠军。", url:"https://www.vaughn.edu/news/vex-high-school-robotics-competition-hosted-at-the-college/" },
  ],

  /* VISITOR STATISTICS — optional. Paste a Cloudflare Web Analytics token (free, no cookies)
     and every page starts reporting visits. Leave empty to collect nothing. */
  analytics: { cloudflareToken:'' },

  /* TOOLS — optional. After setting up server/robotevents-proxy (see its README), paste the
     Worker address here and C2C Replay switches to live match data. Leave empty to use the
     saved data in assets/matchdata.js. */
  tools: { apiProxy:'',
    /* Extra events to load into C2C Replay besides C2C's own (RobotEvents codes), e.g. a
       Signature event the teams want to study. Picked up the next time scripts/fetch_matches.py runs.
       replayStreams: YouTube recordings per event code. scripts/fetch_matches.py works out which
       day and division each one covers from its title and broadcast time. */
    replayEvents: ['RE-V5RC-26-4926', 'RE-V5RC-26-4246', 'RE-V5RC-26-4359', 'RE-V5RC-26-4813', 'RE-V5RC-26-4846', 'RE-VURC-25-0193', 'RE-V5RC-25-2884', 'RE-V5RC-25-0192', 'RE-V5RC-25-9947', 'RE-V5RC-25-9997', 'RE-V5RC-25-0003'],
    replayStreams: {
      'RE-V5RC-26-4926': ['https://youtu.be/swvgMjSPZUI', 'https://youtu.be/5ze98TtLdHI'],
      'RE-V5RC-26-4246': ['https://youtu.be/tpSu4gJw6q0'],
      'RE-V5RC-26-4359': ['https://youtu.be/zhGs-5gah_Y'],
      'RE-V5RC-26-4813': ['https://youtu.be/Nv2zletJdKo', 'https://youtu.be/pbNH35e8e4U'],
      'RE-V5RC-26-4846': ['https://youtu.be/_sHJnULsWzM'],
      'RE-VURC-25-0193': ['https://youtu.be/d2YkaZ_ncGs'],
      'RE-V5RC-25-2884': ['https://youtu.be/JrKLViHt_9M'],
      'RE-V5RC-25-0192': ['https://youtu.be/JkdSbHSRNfo', 'https://youtu.be/3m_KxVhyDFU', 'https://youtu.be/y6GkeR7Uu2E'],
      'RE-V5RC-25-9947': ['https://youtu.be/fQoOJ_XyslE', 'https://youtu.be/wUcZTarU7ys', 'https://youtu.be/m_J74mfy9Uc', 'https://youtu.be/aA2WkzUgYTE'],
      'RE-V5RC-25-9997': ['https://youtu.be/o480MuR5sX4'],
      'RE-V5RC-25-0003': ['https://youtu.be/TeYP6XvfV78', 'https://youtu.be/GPeNrzttd1E'] },
    /* Fine-tune: some recordings run a little behind the broadcast clock. Seconds to add per
       YouTube video id, found by checking one match against the video. */
    replayShift: { 'JrKLViHt_9M': 105, 'tpSu4gJw6q0': -15, 'o480MuR5sX4': 12, 'd2YkaZ_ncGs': 15, 'zhGs-5gah_Y': 25 } },
  /* PARENT QUOTES — real quotes only, with the parent's permission. zh = optional Chinese version. */
  quotes: [
    /* e.g. { text:'…', name:'Parent name', role:'Parent of a VEX IQ student · Bayside', zh:'中文（可选）' },
       Quotes appear on the home page once this has at least one (with the parent's permission). */
  ],

  /* FALL WEEKLY CLASSES — a semester is 15 weeks. Class prices are in classes below.
     Columns: subject, class, grades, day & time, location. */
  weekly: [
    ["Robotics", "Robotics 100", "K–3", "Tue 3:00–4:30pm", "Bayside"],
    ["Robotics", "Robotics 100", "4–6", "Tue 4:30–6:00pm", "Bayside"],
    ["Robotics", "Robotics 100", "1–6", "Tue 4:00–5:30pm", "Mineola"],
    ["Robotics", "Robotics 101", "K–3", "Tue 3:00–4:30pm", "Bayside"],
    ["Robotics", "Robotics 101", "4–6", "Tue 4:30–6:00pm", "Bayside"],
    ["Robotics", "Robotics 200", "7–12", "Tue 6:00–7:30pm", "Bayside"],
    ["Robotics", "Robotics 201", "8–12", "Tue 6:00–7:30pm", "Bayside"],
    ["Robotics", "Robotics 200", "7–12", "Tue 5:30–7:00pm", "Mineola"],
    ["Robotics", "Robotics 100", "K–3", "Thu 3:00–4:30pm", "Bayside"],
    ["Robotics", "Robotics 100", "4–6", "Thu 4:30–6:00pm", "Bayside"],
    ["Robotics", "Robotics 100", "K–3", "Sat 1:00–2:30pm", "Bayside"],
    ["Robotics", "Robotics 100", "1–6", "Thu 4:00–5:30pm", "Mineola"],
    ["Robotics", "Robotics 100", "1–6", "Sat 1:00–2:30pm", "Mineola"],
    ["Robotics", "Robotics 200", "7–12", "Thu 5:30–7:00pm", "Mineola"],
    ["Robotics", "Robotics 200", "7–12", "Sun 1:00–2:30pm", "Bayside"],
    ["Robotics", "Robotics 201", "7–12", "Sun 1:00–2:30pm", "Bayside"],
    ["Programming", "PYP001 Python Programming", "3–6", "Wed 4:00–5:30pm", "Mineola"],
    ["Programming", "CPP001 C++ Programming", "6–12", "Wed 5:30–7:00pm", "Mineola"],
    ["Programming", "CPP001 Programming", "K–5", "Fri 3:30–5:00pm", "Bayside"],
    ["Programming", "CPP002 Programming", "K–5", "Fri 3:30–5:00pm", "Bayside"],
    ["Programming", "CPP003 Programming", "6–12", "Fri 5:00–6:30pm", "Bayside"],
    ["Design", "Special Topic: Design for Manufacturing 100", "6–12", "Thu 6:00–7:30pm", "Bayside"],
    ["Design", "3D Digital Production 100 with Blender", "6–12", "Tue 4:00–5:30pm", "Mineola"],
    ["Design", "3D Digital Production 100 with Blender", "6–12", "Tue 5:30–7:00pm", "Mineola"],
    ["Design", "3D Digital Production 100 with Blender", "6–12", "Wed 4:30–6:00pm", "Bayside"],
    ["Design", "3D Digital Production 100 with Blender", "6–12", "Wed 6:00–7:30pm", "Bayside"],
    ["Design", "3D Digital Production 100 with Blender", "6–12", "Sun 11:30am–1:00pm", "Bayside"],
    ["Competition Math", "AMC 8 Preparation", "5–8", "Sat 10:00–11:30am", "Bayside"],
    ["Competition Math", "AMC 8 Preparation", "5–8", "Sat 3:00–4:30pm", "Bayside"],
  ],
  /* CLASS CALENDAR (calendar.html, Classes view). Edit these; no code changes needed.
     semesters: weekly classes above are drawn only inside a range with timetable:true.
     Owner confirmed: Winter Semester 2027 keeps the Fall weekly times.
     TODO(owner): 15 weekly classes do not fit Jan–Mar; change the end month once winter dates are confirmed. */
  semesters: [
    { key:'fall', label:'Fall Semester 2026', zhLabel:'2026 秋季学期', from:'2026-09-01', to:'2026-12-31', timetable:true },
    { key:'winter', label:'Winter Semester 2027', zhLabel:'2027 冬季学期', from:'2027-01-01', to:'2027-03-31', timetable:true },
  ],
  /* Days with no classes. labs: ['Bayside','Mineola'] or just one. from and to are included.
     TODO(owner): confirm Jan 14, 2027 applies to both labs. */
  closures: [
    { from:'2026-12-24', to:'2027-01-01', labs:['Bayside','Mineola'], label:'No classes', zhLabel:'停课' },
    { from:'2027-01-14', to:'2027-01-14', labs:['Bayside','Mineola'], label:'No classes: teams away at a competition', zhLabel:'停课：战队外出参赛' },
  ],
  /* TODO(owner): are classes cancelled on competition days? 'none' = competitions are only marked,
     'hosted' = no classes on days C2C hosts, 'all' = no classes on any competition day. */
  blockClassesOnCompetitions: 'none',
  /* TODO(owner): confirm whether Winter Semester 2027 runs into April (not shown on the site until confirmed). */
  /* CLASS CATALOGUE — parent-facing names. The key is the internal course code used in weekly above.
     price = the owner-confirmed price of ONE class (semester tuition = 15 × price). No price = not shown.
     Owner confirmed C++ at 150 per class. TODO(owner): confirm prices for Design for Manufacturing,
     Blender, AMC 8 and the summer camps. Team, bootcamp, equipment and entry amounts stay private. */
  classes: {
    "Robotics 100": { n:"Intro to Robotics", zh:"机器人入门", tag:"VEX IQ · Level 1", tagZh:"VEX IQ · 一级", d:"For students who have never built a robot. Kids build VEX IQ robots by hand, learn how motors and sensors work, and write their first code to make them move, in small teams. Next: Robot Design & Coding.", dz:"适合从未搭建过机器人的学生。孩子们亲手搭建 VEX IQ 机器人，了解电机和传感器的工作原理，并编写第一段让机器人动起来的代码，以小组形式进行。下一步：机器人设计与编程。", price:100 },
    "Robotics 101": { n:"Robot Design & Coding", zh:"机器人设计与编程", tag:"VEX IQ · Level 2", tagZh:"VEX IQ · 二级", d:"Students design their own robots for a challenge, write longer programs with sensors, and start an engineering notebook. Next: Summer Competition Bootcamp, or the team evaluation.", dz:"学生针对挑战任务设计自己的机器人，编写使用传感器的更长程序，并开始记录工程笔记。下一步：暑期竞赛集训营，或战队测评。", price:100 },
    "Robotics 200": { n:"Teen Robotics: VEX V5", zh:"青少年机器人：VEX V5", tag:"Level 1", tagZh:"一级", d:"Grades 7–12, no experience needed. Students build larger metal VEX V5 robots, program them, and learn the engineering process competition teams use. Next: Advanced Robotics: VEX V5.", dz:"7–12 年级，无需经验。学生搭建更大型的金属 VEX V5 机器人并为其编程，学习竞赛战队使用的工程流程。下一步：进阶机器人：VEX V5。", price:150 },
    "Robotics 201": { n:"Advanced Robotics: VEX V5", zh:"进阶机器人：VEX V5", tag:"Level 2", tagZh:"二级", d:"More complex mechanisms, autonomous programming and design reviews, at the level expected of a competition team. Next: bootcamp or the team evaluation.", dz:"更复杂的机械结构、自动程序编写和设计评审，达到竞赛战队应有的水平。下一步：集训营或战队测评。", price:150 },
    "PYP001 Python Programming": { n:"Intro to Python", zh:"Python 入门", d:"Students write programs from scratch: variables, loops, logic and small games. Next: C++ Programming 1.", dz:"学生从零编写程序：变量、循环、逻辑和小游戏。下一步：C++ 编程。", price:100 },
    /* C++: the keys are internal codes; parents see only the n / zh names.
       TODO(owner): confirm the C++ grades (Mineola level 1 is 6–12 on Wed; Bayside levels 1 and 2 are K–5 on Fri). */
    "CPP001 C++ Programming": { n:"C++ Programming 1", zh:"C++ 编程 1", price:150 },
    "CPP001 Programming": { n:"C++ Programming 1", zh:"C++ 编程 1", price:150 },
    "CPP002 Programming": { n:"C++ Programming 2", zh:"C++ 编程 2", price:150 },
    "CPP003 Programming": { n:"C++ Programming 3", zh:"C++ 编程 3", price:150 },
    "Special Topic: Design for Manufacturing 100": { n:"Engineering Design & Prototyping", zh:"工程设计与原型制作", d:"Students design parts on the computer and turn them into real objects.", dz:"学生在电脑上设计零件，并把它们做成实物。" },
    "3D Digital Production 100 with Blender": { n:"3D Design & Animation (Blender)", zh:"3D 设计与动画（Blender）", d:"Students model, texture and animate in 3D using Blender, free professional software.", dz:"学生使用免费的专业软件 Blender 进行三维建模、贴图和动画制作。" },
    "AMC 8 Preparation": { n:"AMC 8 Math Prep", zh:"AMC 8 数学备考", d:"Problem-solving practice for the AMC 8 contest.", dz:"针对 AMC 8 竞赛的解题训练。" },
  },
  weeklyNote: { classes:15, minutes:90 },

  /* SUMMER PROGRAMS — camp prices are unconfirmed and bootcamp prices are private, so none are listed. */
  courses: [
    {id:'v5-boot-bay', type:'Competition Bootcamp',k:'bootcamp',loc:'Bayside',t:'VEX V5 Competition Bootcamp',d:'8-week intensive bootcamp for competition team preparation.',g:'Grades 6–12',s:'Mon/Wed/Fri · 9am–12pm or 1–4pm',img:'../gallery/md/moa-2023-028.webp',sessions:['9am–12pm','1pm–4pm']},
    {id:'iq-boot-bay', type:'Competition Bootcamp',k:'bootcamp',loc:'Bayside',t:'VEX IQ Competition Bootcamp',d:'8-week bootcamp for younger students interested in competition teams.',g:'Grades K–8',s:'Tue/Thu/Sat · 9am–12pm or 1–4pm',img:'../gallery/md/worlds-iq-166.webp',sessions:['9am–12pm','1pm–4pm']},
    {id:'v5-boot-min', type:'Competition Bootcamp',k:'bootcamp',loc:'Mineola',t:'VEX V5 Competition Bootcamp',d:'8-week intensive bootcamp for competition team preparation.',g:'Grades 6–12',s:'Mon/Wed/Fri · 9am–12pm or 1–4pm',img:'../gallery/md/sugarrush-019.webp',sessions:['9am–12pm','1pm–4pm']},
    {id:'iq-boot-min', type:'Competition Bootcamp',k:'bootcamp',loc:'Mineola',t:'VEX IQ Competition Bootcamp',d:'8-week bootcamp for younger students interested in competition teams.',g:'Grades K–8',s:'Mon/Wed/Fri · 9am–12pm or 1–4pm',img:'../gallery/md/worlds-iq-144.webp',sessions:['9am–12pm','1pm–4pm']},
    {id:'camp-bay', type:'STEAM Camp',k:'camp',loc:'Bayside',t:'Weekly Academic Camps',d:'Week-long camps covering math, English, Chinese, and STEAM including robotics, 3D printing, and more.',g:'Grades K–12',s:'Mon–Fri · 9am–4pm',img:'../gallery/md/worlds-iq-167.webp',sessions:['Full day 9am–4pm']},
    {id:'camp-min', type:'STEAM Camp',k:'camp',loc:'Mineola',t:'Weekly Academic Camps',d:'Week-long camps covering math, English, Chinese, and STEAM including robotics, 3D printing, and more.',g:'Grades K–12',s:'Mon–Fri · 9am–4pm',img:'../gallery/md/worlds-iq-167.webp',sessions:['Full day 9am–4pm']},
    {id:'found-bay', type:'Weekend Class',k:'weekend',loc:'Bayside',t:'Saturday Robot Lab',d:'A three-hour weekend class for grades K–8: build, code and test a new robot project each session.',g:'Grades K–8',s:'Sat · 9am–12pm',img:'../gallery/md/worlds-iq-158.webp',sessions:['Sat 9am–12pm']},
  ],
  courseImg: 'assets/img/courses/',
  photos: { hero:'assets/img/gallery/md/worlds-hs-086.webp', trophies:'assets/img/gallery/md/sugarrush-052.webp', ms:'assets/img/gallery/md/worlds-ms-vexu-136.webp', iq:'assets/img/gallery/md/worlds-iq-176.webp' },

  /* SPOTS LEFT — class capacity, so cards can say "3 spots left" or "Waitlist".
     Once the portal is live, coaches set this in the portal and you can leave this empty.
     Key = class id: summer programs use the id in courses above (e.g. 'camp-bay');
     fall classes use 'fall-' + location, name, grades, e.g. 'fall-bayside-robotics-100-k-3'.
     Example:  'camp-bay': { cap:16, taken:13 },   → "3 spots left"
               'fall-bayside-robotics-100-k-3': { cap:10, taken:10 },   → "Waitlist" */
  seats: {
  },

  /* SUMMER CAMP WEEKS — the weeks parents can tick when registering for a Weekly Academic Camp.
     weeks: Monday of each camp week, 'YYYY-MM-DD'; add loc:'Bayside' or 'Mineola' if a week runs at
     one campus only, and skip:'Jul 3' for a day off.
     Example: weeks:[ {start:'2027-06-28'}, {start:'2027-07-05', skip:'Jul 5'}, {start:'2027-07-12', loc:'Bayside'} ] */
  campWeeks: { weeks: [] },

  /* COMPETITION DAY DETAILS — extra info for the page of each competition C2C hosts (competitions/<sku>.html).
     Everything else (date, venue, teams, results) comes from RobotEvents automatically.
     Example:
     'VE-V5-27-66870': { schedule:[['7:30 am','Check-in & inspection'],['9:00 am','Qualification matches'],['3:00 pm','Eliminations & awards']],
                         parking:'Free parking in the school lot; enter from the main entrance.', stream:'https://www.youtube.com/@…',
                         notes:'Food is available for purchase.', volunteers:true }   ← volunteers:false hides the volunteer button */
  eventInfo: {
  },

  /* VOLUNTEER ROLES & SHIFTS for the volunteer sign-up page (volunteer.html). Edit freely. */
  volunteer: {
    roles: [['queue','Queuing & field reset','排队引导与场地复位'],['checkin','Check-in & help desk','签到与服务台'],['inspect','Robot inspection helper','机器人检录协助'],
            ['setup','Setup & teardown','布场与撤场'],['photo','Photos & social media','拍照与社交媒体'],['food','Food & hospitality','餐饮与接待']],
    shifts: [['setup','Setup (day before or early morning)','布场（前一天或清晨）'],['am','Morning','上午'],['pm','Afternoon','下午'],['full','Full day','全天'],['teardown','Teardown (end of day)','撤场（结束后）']],
  },

  /* FORMS — where Registration and the tour request are sent.
     endpoint: your Formspree form address, e.g. 'https://formspree.io/f/abcdwxyz'
     (setup: server/formspree-setup.md). A Google Sheet web app also works
     (server/google-sheet-forms/README.md). While empty, both forms open the parent's email app with
     everything filled in, addressed to the email below, so nothing is lost. */
  registration: { endpoint:'https://script.google.com/macros/s/AKfycbzqDx63o3GAdONfYlHp989gd7xRlp3HFNIrcxxiqlMSfXtNl2sExhuTkVk9ADGfM6HM/exec', email:'info@c2crobotics.com' },

  /* EMAIL LIST — Mailchimp (free plan) or similar. In Mailchimp: Audience → Signup forms →
     Embedded form, copy the <form action="..."> address and paste it below. While empty, the
     "Get email updates" button opens an email to us instead. See server/email-and-payments.md. */
  newsletter: { mailchimpAction:'' },

  /* ONLINE PAYMENTS — a Stripe or Square payment link. While empty, no pay button is shown.
     The button appears after a family submits the registration form. */
  payments: { link:'', provider:'' },

  /* C2C's own photos (2025-26 Push Back season). Files: assets/img/gallery/sm|md|lg/<id>.webp
     ev: highlander-2026 (Highlander Summit Signature, Sep 2026, photos by JHO Studio) | sugarrush | worlds-hs | worlds-ms-vexu | worlds-iq, plus earlier seasons
     wpi-2023 | moa-2023 | wpi-2022 | cradle-2022 (photos by JHO Studio).  p:1 = tall (portrait) photo.
     Each photo comes in three sizes, long side 640 (sm), 1100 (md) and 1600 px (lg); phones get the smaller ones. */
  gallery: [{"id":"highlander-2026-001","ev":"highlander-2026"},{"id":"highlander-2026-002","ev":"highlander-2026"},{"id":"highlander-2026-003","ev":"highlander-2026","p":1},{"id":"highlander-2026-004","ev":"highlander-2026"},{"id":"highlander-2026-005","ev":"highlander-2026"},{"id":"highlander-2026-006","ev":"highlander-2026"},{"id":"highlander-2026-007","ev":"highlander-2026"},{"id":"highlander-2026-008","ev":"highlander-2026"},{"id":"highlander-2026-009","ev":"highlander-2026","p":1},{"id":"highlander-2026-010","ev":"highlander-2026"},{"id":"highlander-2026-011","ev":"highlander-2026"},{"id":"highlander-2026-012","ev":"highlander-2026"},{"id":"highlander-2026-013","ev":"highlander-2026"},{"id":"highlander-2026-014","ev":"highlander-2026"},{"id":"highlander-2026-015","ev":"highlander-2026"},{"id":"highlander-2026-016","ev":"highlander-2026"},{"id":"highlander-2026-017","ev":"highlander-2026"},{"id":"highlander-2026-018","ev":"highlander-2026"},{"id":"highlander-2026-019","ev":"highlander-2026"},{"id":"highlander-2026-020","ev":"highlander-2026"},{"id":"highlander-2026-021","ev":"highlander-2026"},{"id":"highlander-2026-022","ev":"highlander-2026"},{"id":"highlander-2026-023","ev":"highlander-2026"},{"id":"highlander-2026-024","ev":"highlander-2026"},{"id":"highlander-2026-025","ev":"highlander-2026"},{"id":"highlander-2026-026","ev":"highlander-2026"},{"id":"highlander-2026-027","ev":"highlander-2026"},{"id":"highlander-2026-028","ev":"highlander-2026"},{"id":"highlander-2026-029","ev":"highlander-2026"},{"id":"highlander-2026-030","ev":"highlander-2026"},{"id":"highlander-2026-031","ev":"highlander-2026"},{"id":"highlander-2026-032","ev":"highlander-2026"},{"id":"highlander-2026-033","ev":"highlander-2026"},{"id":"highlander-2026-034","ev":"highlander-2026"},{"id":"highlander-2026-035","ev":"highlander-2026"},{"id":"highlander-2026-036","ev":"highlander-2026"},{"id":"highlander-2026-037","ev":"highlander-2026"},{"id":"highlander-2026-038","ev":"highlander-2026","p":1},{"id":"highlander-2026-039","ev":"highlander-2026","p":1},{"id":"highlander-2026-040","ev":"highlander-2026"},{"id":"highlander-2026-041","ev":"highlander-2026"},{"id":"highlander-2026-042","ev":"highlander-2026","p":1},{"id":"highlander-2026-043","ev":"highlander-2026"},{"id":"highlander-2026-044","ev":"highlander-2026"},{"id":"highlander-2026-045","ev":"highlander-2026"},{"id":"highlander-2026-046","ev":"highlander-2026"},{"id":"sugarrush-004","ev":"sugarrush"},{"id":"sugarrush-005","ev":"sugarrush"},{"id":"sugarrush-006","ev":"sugarrush"},{"id":"sugarrush-007","ev":"sugarrush"},{"id":"sugarrush-008","ev":"sugarrush"},{"id":"sugarrush-009","ev":"sugarrush"},{"id":"sugarrush-010","ev":"sugarrush"},{"id":"sugarrush-011","ev":"sugarrush"},{"id":"sugarrush-012","ev":"sugarrush"},{"id":"sugarrush-013","ev":"sugarrush"},{"id":"sugarrush-014","ev":"sugarrush"},{"id":"sugarrush-015","ev":"sugarrush"},{"id":"sugarrush-016","ev":"sugarrush"},{"id":"sugarrush-017","ev":"sugarrush"},{"id":"sugarrush-018","ev":"sugarrush"},{"id":"sugarrush-019","ev":"sugarrush"},{"id":"sugarrush-020","ev":"sugarrush"},{"id":"sugarrush-021","ev":"sugarrush"},{"id":"sugarrush-022","ev":"sugarrush"},{"id":"sugarrush-024","ev":"sugarrush"},{"id":"sugarrush-025","ev":"sugarrush"},{"id":"sugarrush-026","ev":"sugarrush"},{"id":"sugarrush-027","ev":"sugarrush"},{"id":"sugarrush-028","ev":"sugarrush"},{"id":"sugarrush-029","ev":"sugarrush"},{"id":"sugarrush-030","ev":"sugarrush"},{"id":"sugarrush-031","ev":"sugarrush"},{"id":"sugarrush-032","ev":"sugarrush"},{"id":"sugarrush-033","ev":"sugarrush"},{"id":"sugarrush-034","ev":"sugarrush"},{"id":"sugarrush-035","ev":"sugarrush"},{"id":"sugarrush-036","ev":"sugarrush"},{"id":"sugarrush-037","ev":"sugarrush"},{"id":"sugarrush-038","ev":"sugarrush"},{"id":"sugarrush-039","ev":"sugarrush"},{"id":"sugarrush-040","ev":"sugarrush"},{"id":"sugarrush-041","ev":"sugarrush"},{"id":"sugarrush-042","ev":"sugarrush"},{"id":"sugarrush-043","ev":"sugarrush"},{"id":"sugarrush-044","ev":"sugarrush"},{"id":"sugarrush-045","ev":"sugarrush","p":1},{"id":"sugarrush-050","ev":"sugarrush"},{"id":"sugarrush-051","ev":"sugarrush"},{"id":"sugarrush-052","ev":"sugarrush"},{"id":"sugarrush-053","ev":"sugarrush"},{"id":"worlds-hs-055","ev":"worlds-hs"},{"id":"worlds-hs-056","ev":"worlds-hs"},{"id":"worlds-hs-057","ev":"worlds-hs"},{"id":"worlds-hs-058","ev":"worlds-hs"},{"id":"worlds-hs-059","ev":"worlds-hs"},{"id":"worlds-hs-060","ev":"worlds-hs"},{"id":"worlds-hs-061","ev":"worlds-hs","p":1},{"id":"worlds-hs-062","ev":"worlds-hs"},{"id":"worlds-hs-063","ev":"worlds-hs"},{"id":"worlds-hs-064","ev":"worlds-hs"},{"id":"worlds-hs-065","ev":"worlds-hs"},{"id":"worlds-hs-066","ev":"worlds-hs"},{"id":"worlds-hs-067","ev":"worlds-hs","p":1},{"id":"worlds-hs-068","ev":"worlds-hs"},{"id":"worlds-hs-075","ev":"worlds-hs"},{"id":"worlds-hs-076","ev":"worlds-hs"},{"id":"worlds-hs-078","ev":"worlds-hs","p":1},{"id":"worlds-hs-079","ev":"worlds-hs"},{"id":"worlds-hs-082","ev":"worlds-hs"},{"id":"worlds-hs-083","ev":"worlds-hs","p":1},{"id":"worlds-hs-084","ev":"worlds-hs","p":1},{"id":"worlds-hs-085","ev":"worlds-hs"},{"id":"worlds-hs-086","ev":"worlds-hs"},{"id":"worlds-hs-087","ev":"worlds-hs"},{"id":"worlds-hs-088","ev":"worlds-hs"},{"id":"worlds-hs-089","ev":"worlds-hs"},{"id":"worlds-hs-090","ev":"worlds-hs"},{"id":"worlds-hs-091","ev":"worlds-hs"},{"id":"worlds-hs-092","ev":"worlds-hs"},{"id":"worlds-ms-vexu-095","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-096","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-098","ev":"worlds-ms-vexu","p":1},{"id":"worlds-ms-vexu-099","ev":"worlds-ms-vexu","p":1},{"id":"worlds-ms-vexu-103","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-105","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-106","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-107","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-108","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-109","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-110","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-111","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-112","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-113","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-114","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-115","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-116","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-118","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-119","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-120","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-123","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-125","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-126","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-127","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-128","ev":"worlds-ms-vexu","p":1},{"id":"worlds-ms-vexu-129","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-130","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-131","ev":"worlds-ms-vexu","p":1},{"id":"worlds-ms-vexu-132","ev":"worlds-ms-vexu","p":1},{"id":"worlds-ms-vexu-133","ev":"worlds-ms-vexu","p":1},{"id":"worlds-ms-vexu-134","ev":"worlds-ms-vexu","p":1},{"id":"worlds-ms-vexu-135","ev":"worlds-ms-vexu"},{"id":"worlds-ms-vexu-136","ev":"worlds-ms-vexu","p":1},{"id":"worlds-ms-vexu-137","ev":"worlds-ms-vexu"},{"id":"worlds-iq-138","ev":"worlds-iq"},{"id":"worlds-iq-139","ev":"worlds-iq"},{"id":"worlds-iq-140","ev":"worlds-iq"},{"id":"worlds-iq-141","ev":"worlds-iq"},{"id":"worlds-iq-142","ev":"worlds-iq"},{"id":"worlds-iq-143","ev":"worlds-iq"},{"id":"worlds-iq-144","ev":"worlds-iq"},{"id":"worlds-iq-145","ev":"worlds-iq"},{"id":"worlds-iq-146","ev":"worlds-iq"},{"id":"worlds-iq-147","ev":"worlds-iq"},{"id":"worlds-iq-148","ev":"worlds-iq","p":1},{"id":"worlds-iq-149","ev":"worlds-iq","p":1},{"id":"worlds-iq-150","ev":"worlds-iq","p":1},{"id":"worlds-iq-151","ev":"worlds-iq"},{"id":"worlds-iq-152","ev":"worlds-iq"},{"id":"worlds-iq-153","ev":"worlds-iq"},{"id":"worlds-iq-154","ev":"worlds-iq"},{"id":"worlds-iq-155","ev":"worlds-iq"},{"id":"worlds-iq-156","ev":"worlds-iq"},{"id":"worlds-iq-157","ev":"worlds-iq"},{"id":"worlds-iq-158","ev":"worlds-iq"},{"id":"worlds-iq-159","ev":"worlds-iq"},{"id":"worlds-iq-160","ev":"worlds-iq"},{"id":"worlds-iq-161","ev":"worlds-iq"},{"id":"worlds-iq-162","ev":"worlds-iq"},{"id":"worlds-iq-163","ev":"worlds-iq"},{"id":"worlds-iq-164","ev":"worlds-iq"},{"id":"worlds-iq-165","ev":"worlds-iq","p":1},{"id":"worlds-iq-166","ev":"worlds-iq","p":1},{"id":"worlds-iq-167","ev":"worlds-iq","p":1},{"id":"worlds-iq-168","ev":"worlds-iq"},{"id":"worlds-iq-169","ev":"worlds-iq","p":1},{"id":"worlds-iq-170","ev":"worlds-iq","p":1},{"id":"worlds-iq-171","ev":"worlds-iq","p":1},{"id":"worlds-iq-172","ev":"worlds-iq","p":1},{"id":"worlds-iq-173","ev":"worlds-iq","p":1},{"id":"worlds-iq-174","ev":"worlds-iq","p":1},{"id":"worlds-iq-175","ev":"worlds-iq","p":1},{"id":"worlds-iq-176","ev":"worlds-iq"},{"id":"worlds-iq-177","ev":"worlds-iq"},{"id":"worlds-iq-178","ev":"worlds-iq","p":1},{"id":"worlds-iq-179","ev":"worlds-iq","p":1},{"id":"worlds-iq-180","ev":"worlds-iq","p":1},{"id":"worlds-iq-181","ev":"worlds-iq","p":1},{"id":"worlds-iq-182","ev":"worlds-iq"},{"id":"worlds-iq-183","ev":"worlds-iq"},{"id":"worlds-iq-184","ev":"worlds-iq"},{"id":"worlds-iq-185","ev":"worlds-iq"},{"id":"worlds-iq-186","ev":"worlds-iq"},{"id":"worlds-iq-187","ev":"worlds-iq","p":1},{"id":"worlds-iq-188","ev":"worlds-iq"},{"id":"worlds-iq-189","ev":"worlds-iq"},{"id":"worlds-iq-190","ev":"worlds-iq"},{"id":"worlds-iq-191","ev":"worlds-iq","p":1},{"id":"worlds-iq-192","ev":"worlds-iq"},{"id":"worlds-iq-193","ev":"worlds-iq"},{"id":"worlds-iq-194","ev":"worlds-iq","p":1},{"id":"worlds-iq-195","ev":"worlds-iq","p":1},{"id":"worlds-iq-196","ev":"worlds-iq","p":1},{"id":"worlds-iq-197","ev":"worlds-iq","p":1},{"id":"wpi-2023-001","ev":"wpi-2023"},{"id":"wpi-2023-002","ev":"wpi-2023","p":1},{"id":"wpi-2023-003","ev":"wpi-2023","p":1},{"id":"wpi-2023-004","ev":"wpi-2023","p":1},{"id":"wpi-2023-005","ev":"wpi-2023","p":1},{"id":"wpi-2023-006","ev":"wpi-2023"},{"id":"wpi-2023-007","ev":"wpi-2023"},{"id":"wpi-2023-008","ev":"wpi-2023","p":1},{"id":"wpi-2023-009","ev":"wpi-2023","p":1},{"id":"wpi-2023-010","ev":"wpi-2023","p":1},{"id":"wpi-2023-011","ev":"wpi-2023","p":1},{"id":"wpi-2023-012","ev":"wpi-2023"},{"id":"wpi-2023-013","ev":"wpi-2023"},{"id":"wpi-2023-014","ev":"wpi-2023","p":1},{"id":"wpi-2023-015","ev":"wpi-2023","p":1},{"id":"wpi-2023-016","ev":"wpi-2023"},{"id":"wpi-2023-017","ev":"wpi-2023"},{"id":"wpi-2023-018","ev":"wpi-2023","p":1},{"id":"wpi-2023-019","ev":"wpi-2023","p":1},{"id":"wpi-2023-020","ev":"wpi-2023","p":1},{"id":"wpi-2023-021","ev":"wpi-2023"},{"id":"wpi-2023-022","ev":"wpi-2023","p":1},{"id":"wpi-2023-023","ev":"wpi-2023"},{"id":"wpi-2023-024","ev":"wpi-2023"},{"id":"wpi-2023-025","ev":"wpi-2023","p":1},{"id":"wpi-2023-026","ev":"wpi-2023"},{"id":"wpi-2023-027","ev":"wpi-2023"},{"id":"wpi-2023-028","ev":"wpi-2023","p":1},{"id":"wpi-2023-029","ev":"wpi-2023"},{"id":"wpi-2023-030","ev":"wpi-2023"},{"id":"wpi-2023-031","ev":"wpi-2023"},{"id":"wpi-2023-032","ev":"wpi-2023"},{"id":"wpi-2023-033","ev":"wpi-2023"},{"id":"wpi-2023-034","ev":"wpi-2023","p":1},{"id":"wpi-2023-035","ev":"wpi-2023","p":1},{"id":"wpi-2023-036","ev":"wpi-2023"},{"id":"wpi-2023-037","ev":"wpi-2023"},{"id":"wpi-2023-038","ev":"wpi-2023"},{"id":"wpi-2023-039","ev":"wpi-2023"},{"id":"wpi-2023-040","ev":"wpi-2023"},{"id":"wpi-2023-041","ev":"wpi-2023"},{"id":"wpi-2023-042","ev":"wpi-2023","p":1},{"id":"wpi-2023-043","ev":"wpi-2023","p":1},{"id":"wpi-2023-044","ev":"wpi-2023","p":1},{"id":"wpi-2023-045","ev":"wpi-2023"},{"id":"wpi-2023-046","ev":"wpi-2023"},{"id":"wpi-2023-047","ev":"wpi-2023"},{"id":"wpi-2023-048","ev":"wpi-2023"},{"id":"wpi-2023-049","ev":"wpi-2023","p":1},{"id":"wpi-2023-050","ev":"wpi-2023","p":1},{"id":"wpi-2023-051","ev":"wpi-2023"},{"id":"wpi-2023-052","ev":"wpi-2023"},{"id":"wpi-2023-053","ev":"wpi-2023"},{"id":"wpi-2023-054","ev":"wpi-2023"},{"id":"wpi-2023-055","ev":"wpi-2023","p":1},{"id":"wpi-2023-056","ev":"wpi-2023"},{"id":"wpi-2023-057","ev":"wpi-2023"},{"id":"wpi-2023-058","ev":"wpi-2023","p":1},{"id":"wpi-2023-059","ev":"wpi-2023"},{"id":"wpi-2023-060","ev":"wpi-2023"},{"id":"wpi-2023-061","ev":"wpi-2023"},{"id":"wpi-2023-062","ev":"wpi-2023","p":1},{"id":"wpi-2023-063","ev":"wpi-2023","p":1},{"id":"wpi-2023-064","ev":"wpi-2023","p":1},{"id":"wpi-2023-065","ev":"wpi-2023"},{"id":"wpi-2023-066","ev":"wpi-2023","p":1},{"id":"wpi-2023-067","ev":"wpi-2023"},{"id":"wpi-2023-068","ev":"wpi-2023","p":1},{"id":"wpi-2023-069","ev":"wpi-2023"},{"id":"wpi-2023-070","ev":"wpi-2023"},{"id":"wpi-2023-071","ev":"wpi-2023"},{"id":"wpi-2023-072","ev":"wpi-2023"},{"id":"wpi-2023-073","ev":"wpi-2023"},{"id":"wpi-2023-074","ev":"wpi-2023"},{"id":"wpi-2023-075","ev":"wpi-2023"},{"id":"wpi-2023-076","ev":"wpi-2023","p":1},{"id":"wpi-2023-077","ev":"wpi-2023","p":1},{"id":"wpi-2023-078","ev":"wpi-2023","p":1},{"id":"wpi-2023-079","ev":"wpi-2023","p":1},{"id":"wpi-2023-080","ev":"wpi-2023","p":1},{"id":"wpi-2023-081","ev":"wpi-2023","p":1},{"id":"wpi-2023-082","ev":"wpi-2023","p":1},{"id":"wpi-2023-083","ev":"wpi-2023"},{"id":"wpi-2023-084","ev":"wpi-2023"},{"id":"wpi-2023-085","ev":"wpi-2023"},{"id":"wpi-2023-086","ev":"wpi-2023"},{"id":"wpi-2023-087","ev":"wpi-2023","p":1},{"id":"wpi-2023-088","ev":"wpi-2023","p":1},{"id":"wpi-2023-089","ev":"wpi-2023"},{"id":"wpi-2023-090","ev":"wpi-2023","p":1},{"id":"wpi-2023-091","ev":"wpi-2023"},{"id":"wpi-2023-092","ev":"wpi-2023"},{"id":"wpi-2023-093","ev":"wpi-2023","p":1},{"id":"wpi-2023-094","ev":"wpi-2023"},{"id":"wpi-2023-095","ev":"wpi-2023"},{"id":"wpi-2023-096","ev":"wpi-2023","p":1},{"id":"wpi-2023-097","ev":"wpi-2023","p":1},{"id":"wpi-2023-098","ev":"wpi-2023"},{"id":"wpi-2023-099","ev":"wpi-2023","p":1},{"id":"wpi-2023-100","ev":"wpi-2023"},{"id":"wpi-2023-101","ev":"wpi-2023","p":1},{"id":"wpi-2023-102","ev":"wpi-2023"},{"id":"wpi-2023-103","ev":"wpi-2023"},{"id":"wpi-2023-104","ev":"wpi-2023"},{"id":"wpi-2023-105","ev":"wpi-2023","p":1},{"id":"wpi-2023-106","ev":"wpi-2023","p":1},{"id":"wpi-2023-107","ev":"wpi-2023","p":1},{"id":"wpi-2023-108","ev":"wpi-2023"},{"id":"wpi-2023-109","ev":"wpi-2023"},{"id":"wpi-2023-110","ev":"wpi-2023"},{"id":"wpi-2023-111","ev":"wpi-2023"},{"id":"wpi-2023-112","ev":"wpi-2023"},{"id":"wpi-2023-113","ev":"wpi-2023"},{"id":"wpi-2023-114","ev":"wpi-2023"},{"id":"wpi-2023-115","ev":"wpi-2023"},{"id":"wpi-2023-116","ev":"wpi-2023"},{"id":"wpi-2023-117","ev":"wpi-2023"},{"id":"wpi-2023-118","ev":"wpi-2023"},{"id":"wpi-2023-119","ev":"wpi-2023"},{"id":"wpi-2023-120","ev":"wpi-2023"},{"id":"wpi-2023-121","ev":"wpi-2023"},{"id":"wpi-2023-122","ev":"wpi-2023","p":1},{"id":"wpi-2023-123","ev":"wpi-2023"},{"id":"wpi-2023-124","ev":"wpi-2023","p":1},{"id":"wpi-2023-125","ev":"wpi-2023"},{"id":"wpi-2023-126","ev":"wpi-2023"},{"id":"wpi-2023-127","ev":"wpi-2023","p":1},{"id":"moa-2023-001","ev":"moa-2023"},{"id":"moa-2023-002","ev":"moa-2023"},{"id":"moa-2023-003","ev":"moa-2023"},{"id":"moa-2023-004","ev":"moa-2023"},{"id":"moa-2023-005","ev":"moa-2023"},{"id":"moa-2023-006","ev":"moa-2023","p":1},{"id":"moa-2023-007","ev":"moa-2023"},{"id":"moa-2023-008","ev":"moa-2023","p":1},{"id":"moa-2023-009","ev":"moa-2023","p":1},{"id":"moa-2023-010","ev":"moa-2023"},{"id":"moa-2023-011","ev":"moa-2023","p":1},{"id":"moa-2023-012","ev":"moa-2023","p":1},{"id":"moa-2023-013","ev":"moa-2023"},{"id":"moa-2023-014","ev":"moa-2023","p":1},{"id":"moa-2023-015","ev":"moa-2023","p":1},{"id":"moa-2023-016","ev":"moa-2023","p":1},{"id":"moa-2023-017","ev":"moa-2023"},{"id":"moa-2023-018","ev":"moa-2023","p":1},{"id":"moa-2023-019","ev":"moa-2023","p":1},{"id":"moa-2023-020","ev":"moa-2023"},{"id":"moa-2023-021","ev":"moa-2023"},{"id":"moa-2023-022","ev":"moa-2023","p":1},{"id":"moa-2023-023","ev":"moa-2023","p":1},{"id":"moa-2023-024","ev":"moa-2023"},{"id":"moa-2023-025","ev":"moa-2023"},{"id":"moa-2023-026","ev":"moa-2023"},{"id":"moa-2023-027","ev":"moa-2023"},{"id":"moa-2023-028","ev":"moa-2023"},{"id":"moa-2023-029","ev":"moa-2023"},{"id":"moa-2023-030","ev":"moa-2023","p":1},{"id":"moa-2023-031","ev":"moa-2023"},{"id":"moa-2023-032","ev":"moa-2023"},{"id":"moa-2023-033","ev":"moa-2023"},{"id":"moa-2023-034","ev":"moa-2023"},{"id":"moa-2023-035","ev":"moa-2023"},{"id":"moa-2023-036","ev":"moa-2023","p":1},{"id":"moa-2023-037","ev":"moa-2023"},{"id":"moa-2023-038","ev":"moa-2023"},{"id":"moa-2023-039","ev":"moa-2023"},{"id":"moa-2023-040","ev":"moa-2023","p":1},{"id":"moa-2023-041","ev":"moa-2023","p":1},{"id":"moa-2023-042","ev":"moa-2023"},{"id":"moa-2023-043","ev":"moa-2023"},{"id":"moa-2023-044","ev":"moa-2023"},{"id":"moa-2023-045","ev":"moa-2023"},{"id":"moa-2023-046","ev":"moa-2023"},{"id":"moa-2023-047","ev":"moa-2023"},{"id":"moa-2023-048","ev":"moa-2023"},{"id":"moa-2023-049","ev":"moa-2023"},{"id":"moa-2023-050","ev":"moa-2023"},{"id":"moa-2023-051","ev":"moa-2023"},{"id":"moa-2023-052","ev":"moa-2023","p":1},{"id":"moa-2023-053","ev":"moa-2023"},{"id":"moa-2023-054","ev":"moa-2023"},{"id":"moa-2023-055","ev":"moa-2023","p":1},{"id":"moa-2023-056","ev":"moa-2023"},{"id":"moa-2023-057","ev":"moa-2023","p":1},{"id":"moa-2023-058","ev":"moa-2023"},{"id":"moa-2023-059","ev":"moa-2023"},{"id":"moa-2023-060","ev":"moa-2023","p":1},{"id":"moa-2023-061","ev":"moa-2023","p":1},{"id":"moa-2023-062","ev":"moa-2023"},{"id":"moa-2023-063","ev":"moa-2023","p":1},{"id":"moa-2023-064","ev":"moa-2023","p":1},{"id":"moa-2023-065","ev":"moa-2023"},{"id":"moa-2023-066","ev":"moa-2023"},{"id":"moa-2023-067","ev":"moa-2023"},{"id":"moa-2023-068","ev":"moa-2023","p":1},{"id":"moa-2023-069","ev":"moa-2023"},{"id":"moa-2023-070","ev":"moa-2023"},{"id":"moa-2023-071","ev":"moa-2023"},{"id":"moa-2023-072","ev":"moa-2023"},{"id":"moa-2023-073","ev":"moa-2023"},{"id":"moa-2023-074","ev":"moa-2023"},{"id":"moa-2023-075","ev":"moa-2023"},{"id":"moa-2023-076","ev":"moa-2023"},{"id":"moa-2023-077","ev":"moa-2023"},{"id":"moa-2023-078","ev":"moa-2023"},{"id":"moa-2023-079","ev":"moa-2023"},{"id":"moa-2023-080","ev":"moa-2023"},{"id":"moa-2023-081","ev":"moa-2023"},{"id":"moa-2023-082","ev":"moa-2023","p":1},{"id":"moa-2023-083","ev":"moa-2023"},{"id":"moa-2023-084","ev":"moa-2023"},{"id":"moa-2023-085","ev":"moa-2023"},{"id":"moa-2023-086","ev":"moa-2023"},{"id":"moa-2023-087","ev":"moa-2023"},{"id":"moa-2023-088","ev":"moa-2023"},{"id":"moa-2023-089","ev":"moa-2023","p":1},{"id":"moa-2023-090","ev":"moa-2023"},{"id":"moa-2023-091","ev":"moa-2023"},{"id":"moa-2023-092","ev":"moa-2023"},{"id":"moa-2023-093","ev":"moa-2023"},{"id":"moa-2023-094","ev":"moa-2023"},{"id":"moa-2023-095","ev":"moa-2023","p":1},{"id":"moa-2023-096","ev":"moa-2023"},{"id":"moa-2023-097","ev":"moa-2023"},{"id":"moa-2023-098","ev":"moa-2023","p":1},{"id":"moa-2023-099","ev":"moa-2023"},{"id":"moa-2023-100","ev":"moa-2023"},{"id":"moa-2023-101","ev":"moa-2023"},{"id":"moa-2023-102","ev":"moa-2023"},{"id":"moa-2023-103","ev":"moa-2023"},{"id":"moa-2023-104","ev":"moa-2023","p":1},{"id":"moa-2023-105","ev":"moa-2023","p":1},{"id":"moa-2023-106","ev":"moa-2023","p":1},{"id":"moa-2023-107","ev":"moa-2023","p":1},{"id":"moa-2023-108","ev":"moa-2023"},{"id":"moa-2023-109","ev":"moa-2023"},{"id":"moa-2023-110","ev":"moa-2023"},{"id":"moa-2023-111","ev":"moa-2023"},{"id":"moa-2023-112","ev":"moa-2023"},{"id":"moa-2023-113","ev":"moa-2023"},{"id":"moa-2023-114","ev":"moa-2023"},{"id":"moa-2023-115","ev":"moa-2023"},{"id":"moa-2023-116","ev":"moa-2023","p":1},{"id":"moa-2023-117","ev":"moa-2023"},{"id":"moa-2023-118","ev":"moa-2023","p":1},{"id":"moa-2023-119","ev":"moa-2023"},{"id":"moa-2023-120","ev":"moa-2023"},{"id":"moa-2023-121","ev":"moa-2023","p":1},{"id":"moa-2023-122","ev":"moa-2023"},{"id":"moa-2023-123","ev":"moa-2023"},{"id":"moa-2023-124","ev":"moa-2023","p":1},{"id":"moa-2023-125","ev":"moa-2023","p":1},{"id":"moa-2023-126","ev":"moa-2023"},{"id":"moa-2023-127","ev":"moa-2023"},{"id":"moa-2023-128","ev":"moa-2023"},{"id":"moa-2023-129","ev":"moa-2023","p":1},{"id":"moa-2023-130","ev":"moa-2023"},{"id":"moa-2023-131","ev":"moa-2023","p":1},{"id":"moa-2023-132","ev":"moa-2023","p":1},{"id":"moa-2023-133","ev":"moa-2023"},{"id":"moa-2023-134","ev":"moa-2023"},{"id":"moa-2023-135","ev":"moa-2023","p":1},{"id":"moa-2023-136","ev":"moa-2023"},{"id":"moa-2023-137","ev":"moa-2023"},{"id":"moa-2023-138","ev":"moa-2023"},{"id":"moa-2023-139","ev":"moa-2023"},{"id":"moa-2023-140","ev":"moa-2023"},{"id":"moa-2023-141","ev":"moa-2023","p":1},{"id":"moa-2023-142","ev":"moa-2023"},{"id":"moa-2023-143","ev":"moa-2023","p":1},{"id":"moa-2023-144","ev":"moa-2023"},{"id":"moa-2023-145","ev":"moa-2023"},{"id":"moa-2023-146","ev":"moa-2023"},{"id":"moa-2023-147","ev":"moa-2023"},{"id":"moa-2023-148","ev":"moa-2023"},{"id":"wpi-2022-001","ev":"wpi-2022","p":1},{"id":"wpi-2022-002","ev":"wpi-2022"},{"id":"wpi-2022-003","ev":"wpi-2022"},{"id":"wpi-2022-004","ev":"wpi-2022","p":1},{"id":"wpi-2022-005","ev":"wpi-2022","p":1},{"id":"wpi-2022-006","ev":"wpi-2022","p":1},{"id":"wpi-2022-007","ev":"wpi-2022","p":1},{"id":"wpi-2022-008","ev":"wpi-2022","p":1},{"id":"wpi-2022-009","ev":"wpi-2022"},{"id":"wpi-2022-010","ev":"wpi-2022","p":1},{"id":"wpi-2022-011","ev":"wpi-2022"},{"id":"wpi-2022-012","ev":"wpi-2022","p":1},{"id":"wpi-2022-013","ev":"wpi-2022"},{"id":"wpi-2022-014","ev":"wpi-2022","p":1},{"id":"wpi-2022-015","ev":"wpi-2022","p":1},{"id":"wpi-2022-016","ev":"wpi-2022"},{"id":"wpi-2022-017","ev":"wpi-2022","p":1},{"id":"wpi-2022-018","ev":"wpi-2022","p":1},{"id":"wpi-2022-019","ev":"wpi-2022","p":1},{"id":"wpi-2022-020","ev":"wpi-2022"},{"id":"wpi-2022-021","ev":"wpi-2022","p":1},{"id":"wpi-2022-022","ev":"wpi-2022","p":1},{"id":"wpi-2022-023","ev":"wpi-2022"},{"id":"wpi-2022-024","ev":"wpi-2022"},{"id":"wpi-2022-025","ev":"wpi-2022"},{"id":"wpi-2022-026","ev":"wpi-2022","p":1},{"id":"wpi-2022-027","ev":"wpi-2022","p":1},{"id":"wpi-2022-028","ev":"wpi-2022"},{"id":"wpi-2022-029","ev":"wpi-2022"},{"id":"wpi-2022-030","ev":"wpi-2022"},{"id":"wpi-2022-031","ev":"wpi-2022","p":1},{"id":"wpi-2022-032","ev":"wpi-2022"},{"id":"wpi-2022-033","ev":"wpi-2022","p":1},{"id":"wpi-2022-034","ev":"wpi-2022","p":1},{"id":"wpi-2022-035","ev":"wpi-2022","p":1},{"id":"wpi-2022-036","ev":"wpi-2022"},{"id":"wpi-2022-037","ev":"wpi-2022","p":1},{"id":"wpi-2022-038","ev":"wpi-2022"},{"id":"wpi-2022-039","ev":"wpi-2022","p":1},{"id":"wpi-2022-040","ev":"wpi-2022"},{"id":"wpi-2022-041","ev":"wpi-2022"},{"id":"wpi-2022-042","ev":"wpi-2022"},{"id":"wpi-2022-043","ev":"wpi-2022","p":1},{"id":"wpi-2022-044","ev":"wpi-2022","p":1},{"id":"wpi-2022-045","ev":"wpi-2022"},{"id":"wpi-2022-046","ev":"wpi-2022"},{"id":"wpi-2022-047","ev":"wpi-2022"},{"id":"wpi-2022-048","ev":"wpi-2022","p":1},{"id":"wpi-2022-049","ev":"wpi-2022","p":1},{"id":"wpi-2022-050","ev":"wpi-2022","p":1},{"id":"wpi-2022-051","ev":"wpi-2022"},{"id":"wpi-2022-052","ev":"wpi-2022","p":1},{"id":"wpi-2022-053","ev":"wpi-2022","p":1},{"id":"wpi-2022-054","ev":"wpi-2022"},{"id":"wpi-2022-055","ev":"wpi-2022"},{"id":"wpi-2022-056","ev":"wpi-2022","p":1},{"id":"wpi-2022-057","ev":"wpi-2022","p":1},{"id":"wpi-2022-058","ev":"wpi-2022"},{"id":"wpi-2022-059","ev":"wpi-2022"},{"id":"wpi-2022-060","ev":"wpi-2022"},{"id":"wpi-2022-061","ev":"wpi-2022"},{"id":"wpi-2022-062","ev":"wpi-2022"},{"id":"wpi-2022-063","ev":"wpi-2022"},{"id":"wpi-2022-064","ev":"wpi-2022","p":1},{"id":"wpi-2022-065","ev":"wpi-2022"},{"id":"wpi-2022-066","ev":"wpi-2022"},{"id":"wpi-2022-067","ev":"wpi-2022"},{"id":"wpi-2022-068","ev":"wpi-2022"},{"id":"wpi-2022-069","ev":"wpi-2022"},{"id":"wpi-2022-070","ev":"wpi-2022"},{"id":"wpi-2022-071","ev":"wpi-2022"},{"id":"wpi-2022-072","ev":"wpi-2022"},{"id":"wpi-2022-073","ev":"wpi-2022","p":1},{"id":"wpi-2022-074","ev":"wpi-2022"},{"id":"wpi-2022-075","ev":"wpi-2022"},{"id":"wpi-2022-076","ev":"wpi-2022"},{"id":"wpi-2022-077","ev":"wpi-2022"},{"id":"wpi-2022-078","ev":"wpi-2022","p":1},{"id":"wpi-2022-079","ev":"wpi-2022","p":1},{"id":"wpi-2022-080","ev":"wpi-2022"},{"id":"wpi-2022-081","ev":"wpi-2022"},{"id":"wpi-2022-082","ev":"wpi-2022"},{"id":"wpi-2022-083","ev":"wpi-2022","p":1},{"id":"wpi-2022-084","ev":"wpi-2022"},{"id":"wpi-2022-085","ev":"wpi-2022"},{"id":"wpi-2022-086","ev":"wpi-2022"},{"id":"wpi-2022-087","ev":"wpi-2022","p":1},{"id":"wpi-2022-088","ev":"wpi-2022","p":1},{"id":"wpi-2022-089","ev":"wpi-2022","p":1},{"id":"wpi-2022-090","ev":"wpi-2022","p":1},{"id":"wpi-2022-091","ev":"wpi-2022"},{"id":"wpi-2022-092","ev":"wpi-2022","p":1},{"id":"wpi-2022-093","ev":"wpi-2022"},{"id":"wpi-2022-094","ev":"wpi-2022"},{"id":"wpi-2022-095","ev":"wpi-2022"},{"id":"wpi-2022-096","ev":"wpi-2022"},{"id":"wpi-2022-097","ev":"wpi-2022"},{"id":"wpi-2022-098","ev":"wpi-2022"},{"id":"wpi-2022-099","ev":"wpi-2022"},{"id":"wpi-2022-100","ev":"wpi-2022"},{"id":"wpi-2022-101","ev":"wpi-2022"},{"id":"wpi-2022-102","ev":"wpi-2022"},{"id":"wpi-2022-103","ev":"wpi-2022","p":1},{"id":"wpi-2022-104","ev":"wpi-2022","p":1},{"id":"wpi-2022-105","ev":"wpi-2022"},{"id":"wpi-2022-106","ev":"wpi-2022","p":1},{"id":"wpi-2022-107","ev":"wpi-2022"},{"id":"wpi-2022-108","ev":"wpi-2022"},{"id":"wpi-2022-109","ev":"wpi-2022","p":1},{"id":"wpi-2022-110","ev":"wpi-2022"},{"id":"wpi-2022-111","ev":"wpi-2022","p":1},{"id":"wpi-2022-112","ev":"wpi-2022"},{"id":"wpi-2022-113","ev":"wpi-2022","p":1},{"id":"wpi-2022-114","ev":"wpi-2022","p":1},{"id":"wpi-2022-115","ev":"wpi-2022","p":1},{"id":"wpi-2022-116","ev":"wpi-2022","p":1},{"id":"wpi-2022-117","ev":"wpi-2022","p":1},{"id":"wpi-2022-118","ev":"wpi-2022","p":1},{"id":"wpi-2022-119","ev":"wpi-2022"},{"id":"wpi-2022-120","ev":"wpi-2022"},{"id":"wpi-2022-121","ev":"wpi-2022"},{"id":"wpi-2022-122","ev":"wpi-2022"},{"id":"wpi-2022-123","ev":"wpi-2022"},{"id":"wpi-2022-124","ev":"wpi-2022"},{"id":"wpi-2022-125","ev":"wpi-2022"},{"id":"wpi-2022-126","ev":"wpi-2022"},{"id":"wpi-2022-127","ev":"wpi-2022","p":1},{"id":"wpi-2022-128","ev":"wpi-2022","p":1},{"id":"wpi-2022-129","ev":"wpi-2022","p":1},{"id":"wpi-2022-130","ev":"wpi-2022","p":1},{"id":"wpi-2022-131","ev":"wpi-2022","p":1},{"id":"wpi-2022-132","ev":"wpi-2022","p":1},{"id":"wpi-2022-133","ev":"wpi-2022","p":1},{"id":"wpi-2022-134","ev":"wpi-2022","p":1},{"id":"wpi-2022-135","ev":"wpi-2022"},{"id":"wpi-2022-136","ev":"wpi-2022","p":1},{"id":"wpi-2022-137","ev":"wpi-2022"},{"id":"cradle-2022-001","ev":"cradle-2022"},{"id":"cradle-2022-002","ev":"cradle-2022"},{"id":"cradle-2022-003","ev":"cradle-2022"},{"id":"cradle-2022-004","ev":"cradle-2022"},{"id":"cradle-2022-005","ev":"cradle-2022"},{"id":"cradle-2022-006","ev":"cradle-2022"},{"id":"cradle-2022-007","ev":"cradle-2022"},{"id":"cradle-2022-008","ev":"cradle-2022"},{"id":"cradle-2022-009","ev":"cradle-2022"},{"id":"cradle-2022-010","ev":"cradle-2022"},{"id":"cradle-2022-011","ev":"cradle-2022"},{"id":"cradle-2022-012","ev":"cradle-2022"},{"id":"cradle-2022-013","ev":"cradle-2022"},{"id":"cradle-2022-014","ev":"cradle-2022"},{"id":"cradle-2022-015","ev":"cradle-2022","p":1},{"id":"cradle-2022-016","ev":"cradle-2022","p":1},{"id":"cradle-2022-017","ev":"cradle-2022"},{"id":"cradle-2022-018","ev":"cradle-2022"},{"id":"cradle-2022-019","ev":"cradle-2022","p":1},{"id":"cradle-2022-020","ev":"cradle-2022"},{"id":"cradle-2022-021","ev":"cradle-2022","p":1},{"id":"cradle-2022-022","ev":"cradle-2022","p":1},{"id":"cradle-2022-023","ev":"cradle-2022","p":1},{"id":"cradle-2022-024","ev":"cradle-2022"},{"id":"cradle-2022-025","ev":"cradle-2022","p":1},{"id":"cradle-2022-026","ev":"cradle-2022","p":1},{"id":"cradle-2022-027","ev":"cradle-2022","p":1},{"id":"cradle-2022-028","ev":"cradle-2022"},{"id":"cradle-2022-029","ev":"cradle-2022"},{"id":"cradle-2022-030","ev":"cradle-2022"},{"id":"cradle-2022-031","ev":"cradle-2022","p":1},{"id":"cradle-2022-032","ev":"cradle-2022"},{"id":"cradle-2022-033","ev":"cradle-2022"},{"id":"cradle-2022-034","ev":"cradle-2022"},{"id":"cradle-2022-035","ev":"cradle-2022"},{"id":"cradle-2022-036","ev":"cradle-2022","p":1},{"id":"cradle-2022-037","ev":"cradle-2022","p":1},{"id":"cradle-2022-038","ev":"cradle-2022"},{"id":"cradle-2022-039","ev":"cradle-2022","p":1},{"id":"cradle-2022-040","ev":"cradle-2022","p":1},{"id":"cradle-2022-041","ev":"cradle-2022","p":1},{"id":"cradle-2022-042","ev":"cradle-2022","p":1},{"id":"cradle-2022-043","ev":"cradle-2022"},{"id":"cradle-2022-044","ev":"cradle-2022","p":1},{"id":"cradle-2022-045","ev":"cradle-2022","p":1},{"id":"cradle-2022-046","ev":"cradle-2022"},{"id":"cradle-2022-047","ev":"cradle-2022"},{"id":"cradle-2022-048","ev":"cradle-2022"},{"id":"cradle-2022-049","ev":"cradle-2022"},{"id":"cradle-2022-050","ev":"cradle-2022"},{"id":"cradle-2022-051","ev":"cradle-2022"},{"id":"cradle-2022-052","ev":"cradle-2022","p":1},{"id":"cradle-2022-053","ev":"cradle-2022","p":1},{"id":"cradle-2022-054","ev":"cradle-2022"},{"id":"cradle-2022-055","ev":"cradle-2022"},{"id":"cradle-2022-056","ev":"cradle-2022"},{"id":"cradle-2022-057","ev":"cradle-2022"},{"id":"cradle-2022-058","ev":"cradle-2022"},{"id":"cradle-2022-059","ev":"cradle-2022","p":1},{"id":"cradle-2022-060","ev":"cradle-2022","p":1},{"id":"cradle-2022-061","ev":"cradle-2022","p":1},{"id":"cradle-2022-062","ev":"cradle-2022","p":1},{"id":"cradle-2022-063","ev":"cradle-2022"},{"id":"cradle-2022-064","ev":"cradle-2022"},{"id":"cradle-2022-065","ev":"cradle-2022","p":1},{"id":"cradle-2022-066","ev":"cradle-2022"},{"id":"cradle-2022-067","ev":"cradle-2022","p":1},{"id":"cradle-2022-068","ev":"cradle-2022","p":1},{"id":"cradle-2022-069","ev":"cradle-2022","p":1},{"id":"cradle-2022-070","ev":"cradle-2022","p":1},{"id":"cradle-2022-071","ev":"cradle-2022","p":1},{"id":"cradle-2022-072","ev":"cradle-2022","p":1},{"id":"cradle-2022-073","ev":"cradle-2022"},{"id":"cradle-2022-074","ev":"cradle-2022"},{"id":"cradle-2022-075","ev":"cradle-2022"},{"id":"cradle-2022-076","ev":"cradle-2022","p":1},{"id":"cradle-2022-077","ev":"cradle-2022"},{"id":"cradle-2022-078","ev":"cradle-2022"},{"id":"cradle-2022-079","ev":"cradle-2022"},{"id":"cradle-2022-080","ev":"cradle-2022","p":1},{"id":"cradle-2022-081","ev":"cradle-2022"},{"id":"cradle-2022-082","ev":"cradle-2022"},{"id":"cradle-2022-083","ev":"cradle-2022","p":1},{"id":"cradle-2022-084","ev":"cradle-2022"},{"id":"cradle-2022-085","ev":"cradle-2022"},{"id":"cradle-2022-086","ev":"cradle-2022","p":1},{"id":"cradle-2022-087","ev":"cradle-2022"},{"id":"cradle-2022-088","ev":"cradle-2022","p":1},{"id":"cradle-2022-089","ev":"cradle-2022","p":1},{"id":"cradle-2022-090","ev":"cradle-2022","p":1},{"id":"cradle-2022-091","ev":"cradle-2022","p":1},{"id":"cradle-2022-092","ev":"cradle-2022","p":1},{"id":"cradle-2022-093","ev":"cradle-2022","p":1},{"id":"cradle-2022-094","ev":"cradle-2022","p":1},{"id":"cradle-2022-095","ev":"cradle-2022"},{"id":"cradle-2022-096","ev":"cradle-2022","p":1},{"id":"cradle-2022-097","ev":"cradle-2022","p":1},{"id":"cradle-2022-098","ev":"cradle-2022","p":1},{"id":"cradle-2022-099","ev":"cradle-2022","p":1},{"id":"cradle-2022-100","ev":"cradle-2022","p":1},{"id":"cradle-2022-101","ev":"cradle-2022","p":1},{"id":"cradle-2022-102","ev":"cradle-2022"},{"id":"cradle-2022-103","ev":"cradle-2022"},{"id":"cradle-2022-104","ev":"cradle-2022","p":1},{"id":"cradle-2022-105","ev":"cradle-2022","p":1},{"id":"cradle-2022-106","ev":"cradle-2022"},{"id":"cradle-2022-107","ev":"cradle-2022","p":1},{"id":"cradle-2022-108","ev":"cradle-2022","p":1},{"id":"cradle-2022-109","ev":"cradle-2022","p":1},{"id":"cradle-2022-110","ev":"cradle-2022","p":1},{"id":"cradle-2022-111","ev":"cradle-2022"},{"id":"cradle-2022-112","ev":"cradle-2022"},{"id":"cradle-2022-113","ev":"cradle-2022","p":1},{"id":"cradle-2022-114","ev":"cradle-2022","p":1},{"id":"cradle-2022-115","ev":"cradle-2022","p":1},{"id":"cradle-2022-116","ev":"cradle-2022","p":1},{"id":"cradle-2022-117","ev":"cradle-2022"},{"id":"cradle-2022-118","ev":"cradle-2022","p":1},{"id":"cradle-2022-119","ev":"cradle-2022","p":1},{"id":"cradle-2022-120","ev":"cradle-2022","p":1},{"id":"cradle-2022-121","ev":"cradle-2022","p":1},{"id":"cradle-2022-122","ev":"cradle-2022","p":1},{"id":"cradle-2022-123","ev":"cradle-2022"},{"id":"cradle-2022-124","ev":"cradle-2022","p":1},{"id":"cradle-2022-125","ev":"cradle-2022","p":1},{"id":"cradle-2022-126","ev":"cradle-2022","p":1},{"id":"cradle-2022-127","ev":"cradle-2022","p":1},{"id":"cradle-2022-128","ev":"cradle-2022"},{"id":"cradle-2022-129","ev":"cradle-2022"},{"id":"cradle-2022-130","ev":"cradle-2022","p":1},{"id":"cradle-2022-131","ev":"cradle-2022","p":1},{"id":"cradle-2022-132","ev":"cradle-2022","p":1},{"id":"cradle-2022-133","ev":"cradle-2022","p":1},{"id":"cradle-2022-134","ev":"cradle-2022","p":1},{"id":"cradle-2022-135","ev":"cradle-2022"},{"id":"cradle-2022-136","ev":"cradle-2022"},{"id":"cradle-2022-137","ev":"cradle-2022"},{"id":"cradle-2022-138","ev":"cradle-2022","p":1},{"id":"cradle-2022-139","ev":"cradle-2022"},{"id":"cradle-2022-140","ev":"cradle-2022","p":1},{"id":"cradle-2022-141","ev":"cradle-2022","p":1},{"id":"cradle-2022-142","ev":"cradle-2022"},{"id":"cradle-2022-143","ev":"cradle-2022","p":1},{"id":"cradle-2022-144","ev":"cradle-2022","p":1},{"id":"cradle-2022-145","ev":"cradle-2022","p":1},{"id":"cradle-2022-146","ev":"cradle-2022"},{"id":"cradle-2022-147","ev":"cradle-2022","p":1},{"id":"cradle-2022-148","ev":"cradle-2022"},{"id":"cradle-2022-149","ev":"cradle-2022","p":1},{"id":"cradle-2022-150","ev":"cradle-2022"},{"id":"cradle-2022-151","ev":"cradle-2022"},{"id":"cradle-2022-152","ev":"cradle-2022","p":1},{"id":"cradle-2022-153","ev":"cradle-2022","p":1},{"id":"cradle-2022-154","ev":"cradle-2022","p":1},{"id":"cradle-2022-155","ev":"cradle-2022"},{"id":"cradle-2022-156","ev":"cradle-2022"},{"id":"cradle-2022-157","ev":"cradle-2022","p":1},{"id":"cradle-2022-158","ev":"cradle-2022"},{"id":"cradle-2022-159","ev":"cradle-2022","p":1},{"id":"cradle-2022-160","ev":"cradle-2022"},{"id":"cradle-2022-161","ev":"cradle-2022"},{"id":"cradle-2022-162","ev":"cradle-2022","p":1},{"id":"cradle-2022-163","ev":"cradle-2022"},{"id":"cradle-2022-164","ev":"cradle-2022","p":1},{"id":"cradle-2022-165","ev":"cradle-2022"},{"id":"cradle-2022-166","ev":"cradle-2022"},{"id":"cradle-2022-167","ev":"cradle-2022","p":1},{"id":"cradle-2022-168","ev":"cradle-2022","p":1},{"id":"cradle-2022-169","ev":"cradle-2022","p":1},{"id":"cradle-2022-170","ev":"cradle-2022","p":1},{"id":"cradle-2022-171","ev":"cradle-2022","p":1},{"id":"cradle-2022-172","ev":"cradle-2022","p":1},{"id":"cradle-2022-173","ev":"cradle-2022","p":1},{"id":"cradle-2022-174","ev":"cradle-2022"},{"id":"cradle-2022-175","ev":"cradle-2022"},{"id":"cradle-2022-176","ev":"cradle-2022"},{"id":"cradle-2022-177","ev":"cradle-2022"},{"id":"cradle-2022-178","ev":"cradle-2022","p":1},{"id":"cradle-2022-179","ev":"cradle-2022","p":1},{"id":"cradle-2022-180","ev":"cradle-2022","p":1},{"id":"cradle-2022-181","ev":"cradle-2022","p":1},{"id":"cradle-2022-182","ev":"cradle-2022","p":1},{"id":"cradle-2022-183","ev":"cradle-2022"},{"id":"cradle-2022-184","ev":"cradle-2022"},{"id":"cradle-2022-185","ev":"cradle-2022","p":1},{"id":"cradle-2022-186","ev":"cradle-2022","p":1},{"id":"cradle-2022-187","ev":"cradle-2022"},{"id":"cradle-2022-188","ev":"cradle-2022","p":1},{"id":"cradle-2022-189","ev":"cradle-2022"},{"id":"cradle-2022-190","ev":"cradle-2022","p":1},{"id":"cradle-2022-191","ev":"cradle-2022","p":1},{"id":"cradle-2022-192","ev":"cradle-2022","p":1},{"id":"cradle-2022-193","ev":"cradle-2022","p":1},{"id":"cradle-2022-194","ev":"cradle-2022","p":1},{"id":"cradle-2022-195","ev":"cradle-2022","p":1},{"id":"cradle-2022-196","ev":"cradle-2022","p":1},{"id":"cradle-2022-197","ev":"cradle-2022"},{"id":"cradle-2022-198","ev":"cradle-2022","p":1},{"id":"cradle-2022-199","ev":"cradle-2022","p":1},{"id":"cradle-2022-200","ev":"cradle-2022"},{"id":"cradle-2022-201","ev":"cradle-2022"},{"id":"cradle-2022-202","ev":"cradle-2022"},{"id":"cradle-2022-203","ev":"cradle-2022","p":1},{"id":"cradle-2022-204","ev":"cradle-2022","p":1},{"id":"cradle-2022-205","ev":"cradle-2022"},{"id":"cradle-2022-206","ev":"cradle-2022","p":1},{"id":"cradle-2022-207","ev":"cradle-2022","p":1},{"id":"cradle-2022-208","ev":"cradle-2022"},{"id":"cradle-2022-209","ev":"cradle-2022","p":1},{"id":"cradle-2022-210","ev":"cradle-2022","p":1},{"id":"cradle-2022-211","ev":"cradle-2022"},{"id":"cradle-2022-212","ev":"cradle-2022"},{"id":"cradle-2022-213","ev":"cradle-2022"},{"id":"cradle-2022-214","ev":"cradle-2022","p":1},{"id":"cradle-2022-215","ev":"cradle-2022","p":1},{"id":"cradle-2022-216","ev":"cradle-2022","p":1},{"id":"cradle-2022-217","ev":"cradle-2022"},{"id":"cradle-2022-218","ev":"cradle-2022","p":1},{"id":"cradle-2022-219","ev":"cradle-2022"},{"id":"cradle-2022-220","ev":"cradle-2022"},{"id":"cradle-2022-221","ev":"cradle-2022"},{"id":"cradle-2022-222","ev":"cradle-2022"},{"id":"cradle-2022-223","ev":"cradle-2022"},{"id":"cradle-2022-224","ev":"cradle-2022"},{"id":"cradle-2022-225","ev":"cradle-2022","p":1},{"id":"cradle-2022-226","ev":"cradle-2022"},{"id":"cradle-2022-227","ev":"cradle-2022","p":1},{"id":"cradle-2022-228","ev":"cradle-2022"},{"id":"cradle-2022-229","ev":"cradle-2022"},{"id":"cradle-2022-230","ev":"cradle-2022"},{"id":"cradle-2022-231","ev":"cradle-2022","p":1},{"id":"cradle-2022-232","ev":"cradle-2022","p":1},{"id":"cradle-2022-233","ev":"cradle-2022"},{"id":"cradle-2022-234","ev":"cradle-2022","p":1},{"id":"cradle-2022-235","ev":"cradle-2022"},{"id":"cradle-2022-236","ev":"cradle-2022","p":1},{"id":"cradle-2022-237","ev":"cradle-2022","p":1},{"id":"cradle-2022-238","ev":"cradle-2022"},{"id":"cradle-2022-239","ev":"cradle-2022"},{"id":"cradle-2022-240","ev":"cradle-2022"},{"id":"cradle-2022-241","ev":"cradle-2022"},{"id":"cradle-2022-242","ev":"cradle-2022"},{"id":"cradle-2022-243","ev":"cradle-2022"},{"id":"cradle-2022-244","ev":"cradle-2022"},{"id":"cradle-2022-245","ev":"cradle-2022"},{"id":"cradle-2022-246","ev":"cradle-2022"},{"id":"cradle-2022-247","ev":"cradle-2022","p":1},{"id":"cradle-2022-248","ev":"cradle-2022","p":1},{"id":"cradle-2022-249","ev":"cradle-2022","p":1},{"id":"cradle-2022-250","ev":"cradle-2022"},{"id":"cradle-2022-251","ev":"cradle-2022","p":1},{"id":"cradle-2022-252","ev":"cradle-2022","p":1},{"id":"cradle-2022-253","ev":"cradle-2022"},{"id":"cradle-2022-254","ev":"cradle-2022"},{"id":"cradle-2022-255","ev":"cradle-2022","p":1},{"id":"cradle-2022-256","ev":"cradle-2022"},{"id":"cradle-2022-257","ev":"cradle-2022"},{"id":"cradle-2022-258","ev":"cradle-2022","p":1},{"id":"cradle-2022-259","ev":"cradle-2022"},{"id":"cradle-2022-260","ev":"cradle-2022"},{"id":"cradle-2022-261","ev":"cradle-2022"},{"id":"cradle-2022-262","ev":"cradle-2022"},{"id":"cradle-2022-263","ev":"cradle-2022"},{"id":"cradle-2022-264","ev":"cradle-2022"},{"id":"cradle-2022-265","ev":"cradle-2022"},{"id":"cradle-2022-266","ev":"cradle-2022"},{"id":"cradle-2022-267","ev":"cradle-2022","p":1},{"id":"cradle-2022-268","ev":"cradle-2022"},{"id":"cradle-2022-269","ev":"cradle-2022","p":1},{"id":"cradle-2022-270","ev":"cradle-2022"},{"id":"cradle-2022-271","ev":"cradle-2022","p":1},{"id":"cradle-2022-272","ev":"cradle-2022"},{"id":"cradle-2022-273","ev":"cradle-2022"},{"id":"cradle-2022-274","ev":"cradle-2022"},{"id":"cradle-2022-275","ev":"cradle-2022"},{"id":"cradle-2022-276","ev":"cradle-2022"},{"id":"cradle-2022-277","ev":"cradle-2022","p":1},{"id":"cradle-2022-278","ev":"cradle-2022","p":1},{"id":"cradle-2022-279","ev":"cradle-2022"},{"id":"cradle-2022-280","ev":"cradle-2022","p":1},{"id":"cradle-2022-281","ev":"cradle-2022","p":1},{"id":"cradle-2022-282","ev":"cradle-2022","p":1},{"id":"cradle-2022-283","ev":"cradle-2022"},{"id":"cradle-2022-284","ev":"cradle-2022","p":1},{"id":"cradle-2022-285","ev":"cradle-2022"},{"id":"cradle-2022-286","ev":"cradle-2022"},{"id":"cradle-2022-287","ev":"cradle-2022"},{"id":"cradle-2022-288","ev":"cradle-2022"},{"id":"cradle-2022-289","ev":"cradle-2022"},{"id":"cradle-2022-290","ev":"cradle-2022"},{"id":"cradle-2022-291","ev":"cradle-2022"},{"id":"cradle-2022-292","ev":"cradle-2022"},{"id":"cradle-2022-293","ev":"cradle-2022"},{"id":"cradle-2022-294","ev":"cradle-2022"},{"id":"cradle-2022-295","ev":"cradle-2022"},{"id":"cradle-2022-296","ev":"cradle-2022"},{"id":"cradle-2022-297","ev":"cradle-2022"},{"id":"cradle-2022-298","ev":"cradle-2022"},{"id":"cradle-2022-299","ev":"cradle-2022"},{"id":"cradle-2022-300","ev":"cradle-2022"},{"id":"cradle-2022-301","ev":"cradle-2022","p":1},{"id":"cradle-2022-302","ev":"cradle-2022"},{"id":"cradle-2022-303","ev":"cradle-2022","p":1},{"id":"cradle-2022-304","ev":"cradle-2022","p":1},{"id":"cradle-2022-305","ev":"cradle-2022"},{"id":"cradle-2022-306","ev":"cradle-2022"},{"id":"cradle-2022-307","ev":"cradle-2022"},{"id":"cradle-2022-308","ev":"cradle-2022"},{"id":"cradle-2022-309","ev":"cradle-2022","p":1},{"id":"cradle-2022-310","ev":"cradle-2022","p":1},{"id":"cradle-2022-311","ev":"cradle-2022","p":1},{"id":"cradle-2022-312","ev":"cradle-2022"},{"id":"cradle-2022-313","ev":"cradle-2022","p":1},{"id":"cradle-2022-314","ev":"cradle-2022"},{"id":"cradle-2022-315","ev":"cradle-2022","p":1},{"id":"cradle-2022-316","ev":"cradle-2022","p":1},{"id":"cradle-2022-317","ev":"cradle-2022","p":1},{"id":"cradle-2022-318","ev":"cradle-2022","p":1},{"id":"cradle-2022-319","ev":"cradle-2022"},{"id":"cradle-2022-320","ev":"cradle-2022","p":1},{"id":"cradle-2022-321","ev":"cradle-2022","p":1},{"id":"cradle-2022-322","ev":"cradle-2022","p":1},{"id":"cradle-2022-323","ev":"cradle-2022","p":1},{"id":"cradle-2022-324","ev":"cradle-2022","p":1},{"id":"cradle-2022-325","ev":"cradle-2022","p":1},{"id":"cradle-2022-326","ev":"cradle-2022","p":1},{"id":"cradle-2022-327","ev":"cradle-2022","p":1},{"id":"cradle-2022-328","ev":"cradle-2022","p":1},{"id":"cradle-2022-329","ev":"cradle-2022","p":1},{"id":"cradle-2022-330","ev":"cradle-2022","p":1},{"id":"cradle-2022-331","ev":"cradle-2022","p":1},{"id":"cradle-2022-332","ev":"cradle-2022","p":1},{"id":"cradle-2022-333","ev":"cradle-2022","p":1},{"id":"cradle-2022-334","ev":"cradle-2022","p":1},{"id":"cradle-2022-335","ev":"cradle-2022","p":1},{"id":"cradle-2022-336","ev":"cradle-2022","p":1},{"id":"cradle-2022-337","ev":"cradle-2022","p":1},{"id":"cradle-2022-338","ev":"cradle-2022","p":1},{"id":"cradle-2022-339","ev":"cradle-2022","p":1},{"id":"cradle-2022-340","ev":"cradle-2022","p":1},{"id":"cradle-2022-341","ev":"cradle-2022","p":1},{"id":"cradle-2022-342","ev":"cradle-2022","p":1},{"id":"cradle-2022-343","ev":"cradle-2022","p":1},{"id":"cradle-2022-344","ev":"cradle-2022"},{"id":"cradle-2022-345","ev":"cradle-2022","p":1},{"id":"cradle-2022-346","ev":"cradle-2022"},{"id":"cradle-2022-347","ev":"cradle-2022","p":1},{"id":"cradle-2022-348","ev":"cradle-2022"},{"id":"cradle-2022-349","ev":"cradle-2022"},{"id":"cradle-2022-350","ev":"cradle-2022"},{"id":"cradle-2022-351","ev":"cradle-2022"},{"id":"cradle-2022-352","ev":"cradle-2022","p":1},{"id":"cradle-2022-353","ev":"cradle-2022"},{"id":"cradle-2022-354","ev":"cradle-2022"},{"id":"cradle-2022-355","ev":"cradle-2022"},{"id":"cradle-2022-356","ev":"cradle-2022","p":1},{"id":"cradle-2022-357","ev":"cradle-2022","p":1},{"id":"cradle-2022-358","ev":"cradle-2022"},{"id":"cradle-2022-359","ev":"cradle-2022","p":1},{"id":"cradle-2022-360","ev":"cradle-2022","p":1},{"id":"cradle-2022-361","ev":"cradle-2022","p":1},{"id":"cradle-2022-362","ev":"cradle-2022","p":1},{"id":"cradle-2022-363","ev":"cradle-2022","p":1},{"id":"cradle-2022-364","ev":"cradle-2022","p":1},{"id":"cradle-2022-365","ev":"cradle-2022","p":1},{"id":"cradle-2022-366","ev":"cradle-2022"},{"id":"cradle-2022-367","ev":"cradle-2022"},{"id":"cradle-2022-368","ev":"cradle-2022"},{"id":"cradle-2022-369","ev":"cradle-2022","p":1},{"id":"cradle-2022-370","ev":"cradle-2022"},{"id":"cradle-2022-371","ev":"cradle-2022","p":1},{"id":"cradle-2022-372","ev":"cradle-2022","p":1},{"id":"cradle-2022-373","ev":"cradle-2022"},{"id":"cradle-2022-374","ev":"cradle-2022"},{"id":"cradle-2022-375","ev":"cradle-2022","p":1},{"id":"cradle-2022-376","ev":"cradle-2022","p":1},{"id":"cradle-2022-377","ev":"cradle-2022","p":1},{"id":"cradle-2022-378","ev":"cradle-2022","p":1},{"id":"cradle-2022-379","ev":"cradle-2022","p":1},{"id":"cradle-2022-380","ev":"cradle-2022","p":1},{"id":"cradle-2022-381","ev":"cradle-2022","p":1},{"id":"cradle-2022-382","ev":"cradle-2022","p":1},{"id":"cradle-2022-383","ev":"cradle-2022"},{"id":"cradle-2022-384","ev":"cradle-2022"},{"id":"cradle-2022-385","ev":"cradle-2022","p":1},{"id":"cradle-2022-386","ev":"cradle-2022","p":1},{"id":"cradle-2022-387","ev":"cradle-2022"}],
  galleryEvents: { 'highlander-2026':'Highlander Summit Signature 2026', 'sugarrush':'Sugar Rush Signature 2026', 'worlds-hs':'Worlds 2026 · High School', 'worlds-ms-vexu':'Worlds 2026 · Middle School & VEX U', 'worlds-iq':'Worlds 2026 · VEX IQ', 'wpi-2023':'WPI Competition · Dec 2023', 'moa-2023':'Mall of America · Aug 2023', 'wpi-2022':'WPI Competition · Dec 2022', 'cradle-2022':'Southern NY State Championship 2022' },
  /* Photographer credit shown in the photo viewer, by event. */
  /* To add an event: give its photos ev:'<id>' in gallery, then add <id> to galleryEvents (full name) and galleryEventInfo (date YYYY-MM, short name), plus gev.<id> / gevs.<id> in i18n.js for 中文; the year chip and dropdown build themselves. */
  galleryEventInfo: { 'highlander-2026':{date:'2026-09', short:'Highlander Summit'}, 'worlds-hs':{date:'2026-04', short:'Worlds · High School'}, 'worlds-ms-vexu':{date:'2026-04', short:'Worlds · MS & VEX U'}, 'worlds-iq':{date:'2026-04', short:'Worlds · VEX IQ'}, 'sugarrush':{date:'2026-01', short:'Sugar Rush'}, 'wpi-2023':{date:'2023-12', short:'WPI (Dec)'}, 'moa-2023':{date:'2023-08', short:'Mall of America'}, 'wpi-2022':{date:'2022-12', short:'WPI (Dec)'}, 'cradle-2022':{date:'2022-03', short:'Southern NY States'} },
  galleryCredits: { 'highlander-2026':'JHO Studio', 'wpi-2023':'JHO Studio', 'moa-2023':'JHO Studio', 'wpi-2022':'JHO Studio', 'cradle-2022':'JHO Studio' },

  /* index 0 = Sunday. Google also reads these hours from the business details at the top of
     index.html and contact.html (openingHoursSpecification): change them there too. */
  hours: [['Sunday','10:00 am – 7:00 pm'],['Monday','Closed'],['Tuesday','6:00 pm – 8:00 pm'],['Wednesday','6:00 pm – 8:00 pm'],['Thursday','1:00 pm – 8:00 pm'],['Friday','10:00 am – 9:00 pm'],['Saturday','10:00 am – 8:00 pm']],
};

/* Merge manualAwards into the RobotEvents data and drop hiddenAwards (safe to call more than once). */
window.C2C.mergeAwards = function (RE) {
  if (!RE || !RE.teams || RE._merged) return RE;
  for (const m of window.C2C.manualAwards || []) {
    const t = RE.teams[m.team]; if (!t) continue;
    const dup = t.awards.some(a => a.sku === m.sku && a.title.replace(/\s*\(WC\)/, '') === m.title);
    if (!dup) t.awards.push({ ...m, level: m.tier, manual: true });
    t.awards.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  }
  const hidden = a => (window.C2C.hiddenAwards || []).some(h =>
    h.team === a.team && h.sku === a.sku && h.title === a.title.replace(/\s*\(WC\)/, ''));
  Object.values(RE.teams).forEach(t => { t.awards = t.awards.filter(a => !hidden(a)); });
  const all = Object.values(RE.teams).flatMap(t => t.awards), tiers = {};
  all.forEach(a => tiers[a.tier] = (tiers[a.tier] || 0) + 1);
  RE.totals = { ...(RE.totals || {}), awards: all.length, tiers };
  RE._merged = true;
  return RE;
};

/* the weekly term open for registration: the first one with at least 3 weeks left (else the last one) */
window.C2C_TERM = () => { const now = Date.parse(new Date().toLocaleDateString('en-CA'));
  const s = window.C2C.semesters.filter(x => x.timetable); return s.find(x => (Date.parse(x.to) - now) / 864e5 >= 21) || s[s.length - 1]; };

/* used while pages render, so it lives with the data (loaded first) */
(()=>{
  const zh=()=>{try{return localStorage.getItem('c2c-lang')==='zh'}catch(e){return false}};
  /* parent-facing class name, level and description (data.js classes), and the semester tuition line */
  window.C2C_CLS=code=>{const c=(window.C2C.classes||{})[code]||{},z=zh();return{name:(z?c.zh:c.n)||code,tag:(z?c.tagZh:c.tag)||'',desc:(z?c.dz:c.d)||''}};
  window.C2C_TUITION=(code,en)=>{const c=(window.C2C.classes||{})[code]||{},p=c.price,w=window.C2C.weeklyNote||{},n=w.classes||15,m=w.minutes||90;if(!p)return'';
    const t='$'+(p*n).toLocaleString('en-US');
    return zh()&&!en?`学期学费：${t}（${n} 节课）· 每节 $${p} · 每节 ${m} 分钟`:`Semester tuition: ${t} for ${n} classes · $${p} per class · ${m} minutes each`};
})();
