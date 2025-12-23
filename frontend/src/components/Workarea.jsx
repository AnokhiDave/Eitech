import React, { useEffect, useState } from "react";

export default function WorkAreaSection() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/workarea")
      .then(res => res.json())
      .then(result => setData(result));
  }, []);

  if (!data) return null;

  return (
    <div
      className="work-section"
      style={{
        background: `
          linear-gradient(to bottom, rgba(255,255,255,0) 61%, #f8f9ff 40%),
          url(${data.images.background}) no-repeat center top/cover
        `
      }}
    >
      
      {/* ---------------------------------------------------------
                ALL CSS HERE
      ---------------------------------------------------------- */}
      <style>{`
        .work-section {
            position: relative;
            padding: 120px 0;
            /* Split background: top 50% image, bottom 50% light blue */
            background: 
                linear-gradient(to bottom, rgba(255,255,255,0) 61%, #f8f9ff 40%),
                url('src/assets/Images/Hero/hero-bg1.png') no-repeat center top/cover;
            overflow: hidden;
            text-align: center;
            color: #fff;
        }

        /* SEC TOP HEADING */
        .work-top-label {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #fff;
          color: #5a4ff3;
          padding: 8px 18px;
          border-radius: 5px;
          font-weight: 600;
          font-size: 17px;
        }

        .work-title {
          font-size: 38px;
          font-weight: 700;
          margin-top: 20px;
          line-height: 1.3;
          color: #fff;
        }

        /* WHITE BOX CARD */
        .work-box {
          background: #fff;
          padding: 80px 60px;
          margin: 70px auto 0;
          width: 85%;
          max-height: 560px;
          border-radius: 18px;
          position: relative;
          color: #000;
        }

        /* MAIN CIRCLE WITH BOY */
        .work-main-img-wrap {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 260px;
          height: 260px;
          border-radius: 50%;
          overflow: hidden;
          border: 10px solid #f1f1f8;
          z-index: 5;
        }
        .work-main-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* 4 STEPS */
        .steps-grid {  
          display: flex;
          flex-direction: column;
          gap: 35px;
          margin-top: -85px;
          align-items: center;
        }

        .step-box1 {
          width: 30%;
          left: -360px;
          top: 130px;
          padding: 25px;
          background: #f8f9ff;
          border-radius: 12px;
          position: relative;
        }

        .step-box2 {
          width: 30%;
          left: -360px;
          top: -45px;
          padding: 25px;
          background: #f8f9ff;
          border-radius: 12px;
          position: relative;
        }

        .step-box3 {
          width: 30%;
          left: 360px;
          top: -55px;
          padding: 25px;
          background: #f8f9ff;
          border-radius: 12px;
          position: relative;
        }

        .step-box4 {
          width: 30%;
          left: 360px;
          top: -230px;
          padding: 25px;
          background: #f8f9ff;
          border-radius: 12px;
          position: relative;
        }

        /* STEP NUMBERS POSITIONED LEFT/RIGHT */
        .step-number1 {
            position: absolute;
            top: 60px;
            left: 320px; /* left of center */
            width: 60px;
            height: 60px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #5a4ff3;
            color: #fff;
            border-radius: 50%;
            font-size: 22px;
            font-weight: 700;
            z-index: 10;
        }

        .step-number2 {
            position: absolute;
            top: 70px;
            right: 323px; /* right of center */
            width: 60px;
            height: 60px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #5a4ff3;
            color: #fff;
            border-radius: 50%;
            font-size: 22px;
            font-weight: 700;
            z-index: 10;
        }

        .step-number3 {
            position: absolute;
            bottom: 75px;
            left: 320px; /* left of center */
            width: 60px;
            height: 60px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #5a4ff3;
            color: #fff;
            border-radius: 50%;
            font-size: 22px;
            font-weight: 700;
            z-index: 10;
        }

        .step-number4 {
            position: absolute;
            bottom: 85px;
            right: 270px; /* right of center */
            width: 60px;
            height: 60px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #5a4ff3;
            color: #fff;
            border-radius: 50%;
            font-size: 22px;
            font-weight: 700;
            z-index: 10;
        }


        .step-title {
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 10px;
          color: #1a1a1a;
        }

        .step-desc {
          font-size: 16px;
          font-weight: 600;
          line-height: 1.6;
          color: #555;
        }

        /* DECORATIVE ELEMENT IMAGES */
        .el {
          position: absolute;
          z-index: 2;
        }

        .el1 {
            top: 445px;
            left: 445px;
            width: 12%;
        }

        .el2 {
            top: 735px;
            left: 445px;
            width: 12%;
        }

        .el3 {
            top: 450px;
            left: 750px;
            width: 12%;
        }

        .el4 {
            top: 720px;
            left: 765px;
            width: 12%;
        }
        .el5 {
            width: 15%;
            right: 0px;
            top: 10px; 
        }
        .el6 { 
            width: 15%;
            top: 30px;
            right: 175px;
            animation: rotate360 23s linear infinite;
        }

        @media (max-width: 900px) {
          .work-box {
            padding: 60px 25px;
          }
          .steps-grid {
            grid-template-columns: 1fr;
          }
          .work-main-img-wrap {
            width: 200px;
            height: 200px;
          }
        }
      `}</style>
      {/* LABEL */}
      <div className="work-top-label">{data.topLabel}</div>

      {/* TITLE */}
      <h2 className="work-title">
        {data.titleLine1} <br />
        {data.titleLine2}
      </h2>

      {/* ELEMENT IMAGES */}
      {data.images.elements.map((img, i) => (
        <img key={i} className={`el el${i + 1}`} src={img} alt="" />
      ))}

      {/* WHITE BOX */}
      <div className="work-box">
        <div className="work-main-img-wrap">
          <img src={data.images.main} alt="Work" />
        </div>

        {/* STEP NUMBERS */}
        {data.steps.map((step, i) => (
          <div key={i} className={step.numberClass}>
            {step.number}
          </div>
        ))}

        {/* STEPS */}
        <div className="steps-grid">
          {data.steps.map((step, i) => (
            <div key={i} className={step.boxClass}>
              <div className="step-title">{step.title}</div>
              <div className="step-desc">{step.description}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
