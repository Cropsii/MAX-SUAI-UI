import{n as e,o as t}from"./chunk-BEldbCjX.js";import{F as n,at as r}from"./iframe-Brins929.js";import{t as i}from"./prop-types-BbtqTc4M.js";import{n as a,t as o}from"./Box-CCKjNI7m.js";import{n as s,t as c}from"./Button-CnZFEtlt.js";import{n as l,t as u}from"./LessonCard-4v086yZm.js";var d=e((()=>{})),f,p,m,h,g=e((()=>{f=n(),p=t(r()),d(),m=t(i()),a(),h=({data:e,renderItem:t,renderButton:n})=>!e||e.length===0?(0,f.jsx)(o,{children:`Пусто`}):(0,f.jsxs)(o,{children:[e.map((n,r)=>(0,f.jsxs)(p.Fragment,{children:[t(n),r<e.length-1&&(0,f.jsx)(`hr`,{className:`List-line`})]},n.id||r)),n&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`br`,{}),n()]})]}),h.propTypes={data:m.default.array.isRequired,renderItem:m.default.func.isRequired,renderButton:m.default.func},h.defaultProps={data:[],renderButton:null},h.__docgenInfo={description:`Универсальный компонент списка, реализующий паттерн Render Props.
Позволяет отрисовывать любые массивы данных с разделителями и опциональной кнопкой в конце.`,methods:[],displayName:`List`,props:{data:{defaultValue:{value:`[]`,computed:!1},description:"Массив данных для отображения.\nКаждый объект должен иметь уникальный `id`, иначе будет использован `index`.",type:{name:`array`},required:!1},renderButton:{defaultValue:{value:`null`,computed:!1},description:`Опциональная функция для отрисовки кнопки или дополнительного контента под списком.`,type:{name:`func`},required:!1},renderItem:{description:`Функция для отрисовки одного элемента списка.
item - Текущий объект из массива data`,type:{name:`func`},required:!0}}}})),_,v,y,b,x,S;e((()=>{_=n(),r(),g(),l(),s(),{fn:v}=__STORYBOOK_MODULE_TEST__,y={title:`Components/List`,component:h,tags:[`autodocs`],parameters:{layout:`centered`},argTypes:{renderItem:{control:!1},renderButton:{control:!1}}},b={args:{data:[{id:1,type:`Лекция`,subjectName:`Проектирование интерфейсов`,name:`Александров А.А. (Профессор)`,time:`08:30 - 10:00`,place:`402-1`,location:`Гастелло`},{id:2,type:`Практика`,subjectName:`Разработка на React`,name:`Смирнова О.И. (Старший преподаватель)`,time:`10:15 - 11:45`,place:`Л-204`,location:`Гастелло`}],renderItem:e=>(0,_.jsx)(u,{...e,noBorder:!0})}},x={args:{data:[{id:1,text:`Тест`},{id:2,text:`Тест 2`}],renderItem:e=>(0,_.jsx)(`div`,{children:e.text}),renderButton:()=>(0,_.jsx)(c,{variant:`SUAI`,text:`Нажми на меня`,onClick:()=>console.log(`hello`)})}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    data: [{
      id: 1,
      type: "Лекция",
      subjectName: "Проектирование интерфейсов",
      name: "Александров А.А. (Профессор)",
      time: "08:30 - 10:00",
      place: "402-1",
      location: "Гастелло"
    }, {
      id: 2,
      type: "Практика",
      subjectName: "Разработка на React",
      name: "Смирнова О.И. (Старший преподаватель)",
      time: "10:15 - 11:45",
      place: "Л-204",
      location: "Гастелло"
    }],
    renderItem: item => <LessonCard {...item} noBorder />
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    data: [{
      id: 1,
      text: "Тест"
    }, {
      id: 2,
      text: "Тест 2"
    }],
    renderItem: item => <div>{item.text}</div>,
    renderButton: () => <Button variant={"SUAI"} text={"Нажми на меня"} onClick={() => console.log("hello")}></Button>
  }
}`,...x.parameters?.docs?.source}}},S=[`Default`,`WithButton`]}))();export{b as Default,x as WithButton,S as __namedExportsOrder,y as default};