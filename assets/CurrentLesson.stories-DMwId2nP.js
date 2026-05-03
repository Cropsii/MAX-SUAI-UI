import{n as e,o as t}from"./chunk-BEldbCjX.js";import{F as n,at as r}from"./iframe-Brins929.js";import{t as i}from"./prop-types-BbtqTc4M.js";import{n as a,t as o}from"./image-DtkkpJR4.js";import{n as s,t as c}from"./Box-CCKjNI7m.js";import{n as l,t as u}from"./LessonCard-4v086yZm.js";var d,f,p,m,h,g,_=e((()=>{d=`_progressItems_57pkx_1`,f=`_nextInfo_57pkx_2`,p=`_timeLeft_57pkx_6`,m=`_bar_57pkx_11`,h=`_bg_57pkx_42`,g={progressItems:d,nextInfo:f,timeLeft:p,bar:m,bg:h}})),v,y,b,x=e((()=>{v=n(),r(),_(),y=t(i()),s(),o(),l(),b=({progress:e,timeLeft:t,next:n,...r})=>(0,v.jsxs)(c,{variant:`middle`,className:g.wrapper,children:[(0,v.jsx)(a,{width:150,height:150,src:`/Vector.svg`,className:g.bg,alt:``,"aria-hidden":`true`}),(0,v.jsx)(u,{noBorder:!0,...r}),typeof e==`number`&&!n&&(0,v.jsxs)(`div`,{className:g.progressContainer,children:[(0,v.jsxs)(`div`,{className:g.timeLeft,children:[t,` осталось`]}),(0,v.jsx)(`progress`,{min:0,max:100,value:e,className:g.bar})]}),n&&(0,v.jsx)(c,{className:g.nextInfo,children:(0,v.jsxs)(`div`,{children:[`Начнется через: `,(0,v.jsx)(`strong`,{children:n})]})})]}),b.propTypes={...u.propTypes,progress:y.default.number,timeLeft:y.default.string,next:y.default.string},b.__docgenInfo={description:``,methods:[],displayName:`CurrentLesson`,props:{type:{description:``,type:{name:`enum`,value:[{value:`"Лекция"`,computed:!1},{value:`"Лабораторная работа"`,computed:!1},{value:`"Практическая работа"`,computed:!1}]},required:!0},subjectName:{description:``,type:{name:`string`},required:!0},name:{description:``,type:{name:`string`},required:!0},time:{description:``,type:{name:`string`},required:!0},place:{description:``,type:{name:`string`},required:!0},location:{description:``,type:{name:`string`},required:!0},noBorder:{description:``,type:{name:`bool`},required:!1},progress:{description:``,type:{name:`number`},required:!1},timeLeft:{description:``,type:{name:`string`},required:!1},next:{description:``,type:{name:`string`},required:!1}}}})),S,C,w,T;e((()=>{r(),x(),S={title:`Components/Расписание/Текущее занятие`,component:b,args:{},tags:[`autodocs`],parameters:{layout:`centered`}},C={args:{type:`Лекция`,subjectName:`Название предмета`,name:`Имя преподоавтеля и статус`,time:`10:00 - 11:30`,place:`23-10`,progress:70,timeLeft:`25 мин`,location:`Гастелло`}},w={args:{type:`Практика`,subjectName:`Название предмета`,name:`Имя преподоавтеля и статус`,time:`10:00 - 11:30`,place:`23-10`,progress:0,timeLeft:``,next:`2 часа 40 минут`,location:`Гастелло`}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    type: "Лекция",
    subjectName: "Название предмета",
    name: "Имя преподоавтеля и статус",
    time: "10:00 - 11:30",
    place: "23-10",
    progress: 70,
    timeLeft: "25 мин",
    location: "Гастелло"
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    type: "Практика",
    subjectName: "Название предмета",
    name: "Имя преподоавтеля и статус",
    time: "10:00 - 11:30",
    place: "23-10",
    progress: 0,
    timeLeft: "",
    next: "2 часа 40 минут",
    location: "Гастелло"
  }
}`,...w.parameters?.docs?.source}}},T=[`Default`,`NextLesson`]}))();export{C as Default,w as NextLesson,T as __namedExportsOrder,S as default};