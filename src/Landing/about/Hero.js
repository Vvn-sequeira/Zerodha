import React from "react";

function Hero() {
  return (
    <div className="container ">
      <div className="row mb-5">
        <h1 className="fs-2 text-center mt-5 pt-5">
          We pioneered the discount broking model in India <br></br>
          Now, we are breaking ground with our technology.
        </h1>
      </div>

      <div className="row border-top mt-5 text-muted  fs-6 p-5" style={{lineHeight: "1.9"}}>
        <div className="col-6 mt-4">
          <p>
            We kick—started operations on the 15th of August, 2mø with the goal
            Of breaking au barriers that traders and investors face in India in
            terns of cost, support, and technology. We named the Zerodha. a
            co•bination Of Zero and "Rodha"i the Sanskrit word for barrier.
          </p>
          <p>
            Today, our disruptive pricing •odels and in—house technology have
            —ade us the biggest stock broker in India.
          </p>
          <p>
            Over Crore Clients place lof orders every day through Our powerful
            ecosyste of invest—nt platforms, contributing over 158 of att Indian
            retail trading votu•es.
          </p>
        </div>
        <div className="col-6 mt-4">
          <p>
            In addition, we run a number of popular open online educational and
            community initiatives to empower retail traders and investors.
          </p>
          <p>
           <a href="#" className="text-decoration-none"> Rainmatter, </a>our fintech fund and incubator, has invested in several
            fintech startups with the goal of growing the Indian capital
            markets.
          </p>
          <p>
            And yet, we are always up to something new every Catch up on the
            latest updates on our blog or the media is saying about us.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
