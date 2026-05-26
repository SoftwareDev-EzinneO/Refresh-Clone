import React from "react";
import "./liveclass.css";
import  { useState } from 'react';

export default function liveclass() {
  const [activeTab, setActiveTab] = useState('upcoming');

  return (
    <div className="streak">

      {/* HERO */}
      <section className="hero">

        <div className="hero-image">
          <img
            src="https://cdn.prod.website-files.com/6744e71b115ff83278f43fd3/68dda9683646960efb12c3cb_587208b70129589ffeed172872d0db16_hero-image_classes.avif"
            alt="streak"
          />
        </div>

        <div className="hero-content" >
          <h1>Streak <b>Classes </b>: <br />Live with experts</h1>

          <p>
            Learn, ask questions, and <b>see Streak features in action!</b>
          </p>

          
        </div>

        
      </section>

       
      <div className="cover-of-the-buttons">
      <div className="tab-buttons">
        <button 
          onClick={() => setActiveTab('upcoming')}
          className={activeTab === 'upcoming' ? 'active' : ''}
          id="btn1"
        >
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="M200-80q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-80h80v80h320v-80h80v80h40q33 0 56.5 23.5T840-720v560q0 33-23.5 56.5T760-80H200Zm0-80h560v-400H200v400Zm0-480h560v-80H200v80Zm0 0v-80 80Z"/></svg>     Upcoming Classes
        </button>
        <button 
          onClick={() => setActiveTab('past')}
          className={activeTab === 'past' ? 'active' : ''}
          id="btn2"
        >
         <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="m480-420 240-160-240-160v320Zm28 220h224q-7 26-24 42t-44 20L228-85q-33 5-59.5-15.5T138-154L85-591q-4-33 16-59t53-30l46-6v80l-36 5 54 437 290-36Zm-148-80q-33 0-56.5-23.5T280-360v-440q0-33 23.5-56.5T360-880h440q33 0 56.5 23.5T880-800v440q0 33-23.5 56.5T800-280H360Zm0-80h440v-440H360v440Zm220-220ZM218-164Z"/></svg> Past Records
        </button>
      </div>

      {/* Conditional Content */}
      <div className="tab-content">
        {activeTab === 'upcoming' && (
          <div>
            <br />
            <br />
            <div className="upcoming-classes-cover">
<div className="calendar">
Wed
<br />
<b>   27</b>
<br />
May 2026
</div>
<div className="class-details">
<h2>How to import your data into Streak ⬆🚦</h2>
<p className="time">11:00 am PT</p>
<br />
In this class we'll walk you through how to import from spreadsheets, CRMs, or lead lists and get set up the right way in your pipeline.

</div>
            </div>
          </div>
        )}
        {activeTab === 'past' && (
          <div>
            <h3>Past Records</h3>
            <p>List of your completed classes and history go here.</p>
          </div>
        )}
</div>
        
      
    </div>
  


     
<style>
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,100..700;1,100..700&family=Kalam:wght@300;400;700&family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&display=swap');

</style>
<style>
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,100..700;1,100..700&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Kalam:wght@300;400;700&family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&display=swap');
</style>


    </div>
    
  );
}