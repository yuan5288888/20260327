import React, { useEffect, useState } from 'react';
import './style.css';

const CircularSkill = ({ name, percent }) => (
  <li className="skill-item-container">
    <div className="skill-item">
      <svg viewBox="0 0 36 36" className="circular-chart">
        <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
        <path className="circle" strokeDasharray={`${percent}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
      </svg>
      <span>{name}</span>
    </div>
  </li>
);

const ProgressBar = ({ name, score, animate }) => (
  <li>
    <div className="prog-label">{name}</div>
    <div className="prog-bar-container">
      <div 
        className="prog-bar-fill" 
        style={{ width: animate ? `${score}%` : '0%' }}
      ></div>
    </div>
  </li>
);

const App = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const skills = [
    { name: "前端網頁開發", percent: 90 },
    { name: "後端網頁", percent: 80 },
    { name: "平面設計", percent: 85 },
    { name: "插畫", percent: 75 },
    { name: "品牌視覺規劃", percent: 80 },
    { name: "介面/網頁設計", percent: 85 },
    { name: "AutoCAD製圖", percent: 70 },
    { name: "3D建模彩現", percent: 65 },
    { name: "設計企劃", percent: 85 }
  ];

  const programming = [
    { name: "C++", score: 70 },
    { name: "VB.net", score: 60 },
    { name: "AutoLisp", score: 85 },
    { name: "Verilog", score: 50 },
    { name: "Python", score: 75 },
    { name: "Html/Css/Js", score: 95 },
    { name: "Pug/Sass", score: 90 }
  ];

  return (
    <div className="resume">
      {/* Left Column */}
      <div className="left">
        <div className="block">
          <h4>Skills</h4>
          <h2>專業技能</h2>
          <ul className="list-skill">
            {skills.map((s, i) => <CircularSkill key={i} name={s.name} percent={s.percent} />)}
          </ul>
        </div>
        <div className="block">
          <h4>Programming Skill</h4>
          <h2>程式技能</h2>
          <ul className="listprogram">
            {programming.map((p, i) => (
              <ProgressBar key={i} name={p.name} score={p.score} animate={animate} />
            ))}
          </ul>
        </div>
      </div>

      {/* Right Column */}
      <div className="right">
        <h1>吳哲宇</h1>
        <h4>動畫互動網頁特效入門 | 墨雨設計</h4>
        <hr />
        <p>動畫互動網頁程式入門講師、墨雨設計 Monoame Design 負責人、設計與網頁全端雙棲的工程師，為了有趣的想法赴湯蹈火。</p>
        
        <div className="buttons">
          <a href="#" className="btn-resume">作品集</a>
          <a href="#" className="btn-resume">GitHub</a>
        </div>

        <div className="block">
          <h4>Experience / Works</h4>
          <h2>經歷與作品</h2>
          <ul className="listExperience">
            <li>2014 康師傅 活動用體感切醬料包遊戲 程式開發...</li>
            <li>2015 RemyMartin & Selinko 智慧酒瓶認證 UI/UX...</li>
            <li>2016 Complex Festival 複雜生活節互動官網...</li>
            <li>2017 台北聲音地景計畫官網 設計 / 開發...</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default App;