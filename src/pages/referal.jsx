import React from 'react';
import './referal.css';
<style>
@import url('https://fonts.googleapis.com/css2?family=Chelsea+Market&family=Kavoon&family=Pacifico&display=swap');
</style>


function Referal() {
  return (
    <div className="page-container">
      <div className="content-wrapper">
        
        <div className="breadcrumbs">
         <span>All Collections</span> &gt; <span>Frequently asked questions</span> &gt; <span className="active-breadcrumb">Referral Program</span>
        </div>

       
        <h1 className="main-title">Referral Program</h1>
        <p className="subtitle">Increase your Streak limits by referring your friends</p>

      
        <div className="author-container">
          <div className="avatar-placeholder">JK</div>
          <div>
            <div className="author-name">Written by Jasen Kim</div>
            <div className="author-date">September 13, 2024</div>
            <br />
          </div>
        </div>
  <div className="body-text">
          <p>
            Our referral program allows you to increase your Streak limits by referring your friends. 
            For every new user who installs Streak using your unique referral link, both you and your 
            friend will get an additional <strong>20 mail merge</strong> messages per day.
          </p>
              <p>
            To get your unique referral link:<br />
            1)  Click the <strong>Streak icon</strong> in Gmail's top bar<br />
            2)  Click the <strong>Refer a Friend</strong> link to see your unique link
          </p>
          <div>
            <img src="https://cdn.dribbble.com/userupload/14172467/file/original-a26e82644a42f6a4b14e772a8f52f9f1.png?resize=752x&vertical=center" alt="" />
          </div>
        </div>
          <p>
            Your limit will be maxed out at <strong>800 mail merge</strong> emails per day 
            (including what you get on the free plan).
          </p>

          <p>
            <strong>Note:</strong> If you're currently on a trial or paid plan, you can still 
            accumulate additional mail merges, but they won't apply until you downgrade to the free plan.
          </p>

          <h2 className="section-heading">How to see your mail merge limits</h2>
          
          <p>
            To see your current mail merge limits, click on the <strong>Streak icon</strong> in 
            Gmail's top bar, then select <strong>Manage Billing and Teams</strong>.
          </p>

          <div className="limits-card">
            <div className="card-header">
              <span className="card-title">Plan Limits</span>
              <div className='refer'>
                <h3><strong>Refer a friend</strong></h3>
              </div>
            </div>
            <div className="card-row">
              <span className="row-label">Free plan:</span>
              <span className="row-value"><strong>50</strong> mail merge emails/day</span>
            </div>
            <div className="card-row">
              <span className="row-label">Referrals (0):</span>
              <span className="row-value"><strong>0</strong> mail merge emails/day</span>
            </div>
            <div className="card-row-total">
              <span className="row-label">Total limits:</span>
              <span className="row-value"><strong>50</strong> mail merge emails/day</span>
            </div>
          </div>

        <div className="feedback-container">
          <p className="feedback-title">Did this answer your question?</p>
          <div className="emoji-row">
            <button className="emoji-button" aria-label="Disappointed">&#128512;</button>
            <button className="emoji-button" aria-label="Neutral">&#128552;</button>
            <button className="emoji-button" aria-label="Smiling">&#128516;</button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Referal;