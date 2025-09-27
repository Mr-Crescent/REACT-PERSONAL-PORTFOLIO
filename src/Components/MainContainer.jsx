import React from 'react';
import myImage from '../images/My project (1.png' 
import portfolioImage1 from '../images/1.jpg'
import portfolioImage2 from '../images/2.jpg'
import portfolioImage3 from '../images/3.jpg'
import portfolioImage4 from '../images/4.jpg'
import portfolioImage5 from '../images/5.jpg'
import portfolioImage6 from '../images/6.jpeg'

<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css" />

function MainContainer() {
  return (
    <div className='body'> 
      <div className='main-container' id='Home'>
        <div className='aside'>
          <div className='logo'>
            <a href="#nowhere"><span>C</span>rescent</a>
          </div>

          <div className='nav-toggler'>
            <span></span>
          </div>

          <ul className='nav'>
            <li><a href="#Home" className='active'> <i className='fa fa-home'></i>  Home</a></li>
            <li><a href="#About"> <i className='fa fa-user'></i>  About</a></li>
            <li><a href="#Services"> <i className='fa fa-list'></i>  Services</a></li>
            <li><a href="#Portfolio"> <i className='fa fa-briefcase'></i>  Portfolio</a></li>
            <li><a href="#Contact"> <i className='fa fa-comments'></i>  Contact</a></li>
          </ul>
        </div>

        <div className='main-content'>
          <section className='home-section'>
            <div className='container'>
              <div className="row">
                <div className='home-info padd-15'>
                  <h3 className="hello">
                    Hello, My name is <span className='name'>  Mr. Crescent</span>
                  </h3>

                  <h3 className='my-proffesion'>I'm a <span className='typing'>Web Developer</span></h3>

                  <p>I am a Web developer with extensive experience for over 10 years. My expertise is to create and design websites. At the same time, I do tutoring and have been ranked the best tutor in fiveer...</p>

                  <a href="#contact" className='btn hire-me'>Hire Me</a>
                </div>

                <div className='home-img padd-15'>
                  <img src={myImage} alt="myImage" />
                </div>
              </div>
            </div>
          </section>

          <section className='about-section padding-left-15' id='About'>
            <div className="container">
              <div className="row">
                <div className="section-title">
                  <h2>About Me</h2>
                </div>
              </div>

              <div className="row">
                <div className="about-content">
                  <div className="row">
                    <div className="about-text">
                      <h3>I'm Mr. Crescent and a<span> Web Developer</span></h3>
                      <p>The passion for Web development and coding in general is inside me. I have been developing softwares and more so websites which attain required standards. I am profficient in the following programming languages just to mention a few: C++, C, C#, JAVASCRIPT, MongoDB, REACT.JS, REACT-NATIVE, JAVA, KOTLIN and Python just to mention a few...I am also a spotify podcaster, a freelancer and a tutor.</p>
                    </div>
                  </div>

                  <div className="row">
                    <div className="personal-info">
                      <div className="row">
                        <div className="info-item">
                          <p>Birthday: <span>26 Jan 2003 </span></p>
                        </div>
                         
                        <div className="info-item">
                          <p>Age: <span>21 </span></p>
                        </div>

                        <div className="info-item">
                          <p>Website: <span>www.mrcrescent.com</span></p>
                        </div>

                        <div className="info-item">
                          <p>Email: <span>meshcrescent@gmail.com</span></p>
                        </div>

                        <div className="info-item">
                          <p>Degree: <span>B.Sc. Software Engineering</span></p>
                        </div>

                        <div className="info-item">
                          <p>Phone: <span>+254 716756641</span></p>
                        </div>

                        <div className="info-item">
                          <p>City: <span>Nairobi</span></p>
                        </div>

                        <div className="info-item">
                          <p>Freelance: <span>Availlable</span></p>
                        </div>
                      </div>

                      <div className="row">
                        <div className="buttons">
                          <a href="#nowhere" className='btn'>Download CV</a>
                          <a href="#contact" className='btn hire-me'>Hire Me</a>
                        </div>
                      </div>

                    </div>
                    <div className="skills">
                      <div className="row">
                        <div className="skill-item">
                          <h5>REACT-NATIVE</h5>
                          <div className="progress">
                            <div className="progress-in" style={{width: "76%"}}></div>
                            <div className="skill-percentage">76%</div>
                          </div>
                        </div>

                        <div className="skill-item">
                          <h5>JS</h5>
                          <div className="progress">
                            <div className="progress-in" style={{width: "86%"}}></div>
                            <div className="skill-percentage">86%</div>
                          </div>
                        </div>

                        <div className="skill-item">
                          <h5>PYTHON</h5>
                          <div className="progress">
                            <div className="progress-in" style={{width: "66%"}}></div>
                            <div className="skill-percentage">66%</div>
                          </div>
                        </div>

                        <div className="skill-item">
                          <h5>PHP</h5>
                          <div className="progress">
                            <div className="progress-in" style={{width: "96%"}}></div>
                            <div className="skill-percentage">96%</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="education">
                      <h3 className="title">Education</h3>

                      <div className="row">
                        <div className="timeline-box">
                          <div className="timeline shadow-dark">
                            <div className="timeline-item">
                              <div className="circle-dot"></div>
                              <h3 className="timeline-date">
                                <i className='fa fa-calender'></i> 2019 - 2021
                              </h3>

                              <h4 className='timeline-title'>
                                Masters in Information and system management
                              </h4>

                              <p className='timeline-text'> I hold a Master's degree in Information and System management from Kirke University in Switzerland. This has given me the ability to advance and build capacity to a higher level by meeting other people and building connection.</p>
                            </div>

                            <div className="timeline-item">
                              <div className="circle-dot"></div>
                              <h3 className="timeline-date">
                                <i className='fa fa-calender'></i> 2016 - 2018
                              </h3>

                              <h4 className='timeline-title'>
                                Bachelor's degree in Software Engineering
                              </h4>

                              <p className='timeline-text'> I hold a Bachelor's degree in Software Engineering from Kisii University - Kenya. With this in place, it has given me from basics to advanced of the tech field. I have learnt like system administration and software development.</p>
                            </div>

                            <div className="timeline-item">
                              <div className="circle-dot"></div>
                              <h3 className="timeline-date">
                                <i className='fa fa-calender'></i> 2013 - 2015
                              </h3>

                              <h4 className='timeline-title'>
                                Bachelor's degree in Computer Science
                              </h4>

                              <p className='timeline-text'> I hold a Bachelor's degree in Computer Science from Harvard University. I was among the Harvard CS50 Cohort 2021. Practice and mentorship from the gurus in the industry has opened channels of improvement and the need for perfection in any project.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div> 

                    <div className="experience padding-left-15">
                      <h3 className="title">Experience</h3>

                      <div className="row">
                        <div className="timeline-box">
                          <div className="timeline shadow-dark">
                            <div className="timeline-item">
                              <div className="circle-dot"></div>
                              <h3 className="timeline-date">
                                <i className='fa fa-calender'></i> 2022 - NOW
                              </h3>

                              <h4 className='timeline-title'>
                                CEO CRESCENT SOFTWARE.CO LIMITED
                              </h4>

                              <p className='timeline-text'> I am the CEO and founder of Crescent Softwares. I work and manage everything in the company and moreso, I work closely with the MERN development team in delivering full-stack applications. As a company, we also deliver freelancing work to clients.</p>
                            </div>

                            <div className="timeline-item">
                              <div className="circle-dot"></div>
                              <h3 className="timeline-date">
                                <i className='fa fa-calender'></i> 2021 - 2022
                              </h3>

                              <h4 className='timeline-title'>
                                LECTURER MORINGA SCHOOL OF CODING
                              </h4>

                              <p className='timeline-text'> I have taught in one of the best coding schools in Kenya - Moringa School of Coding. I worked closely with the front-end team and it really improved my skills in tutoring by trying always to meet the needs of students and aiming for perfection.</p>
                            </div>

                            <div className="timeline-item">
                              <div className="circle-dot"></div>
                              <h3 className="timeline-date">
                                <i className='fa fa-calender'></i> 2019 - NOW
                              </h3>

                              <h4 className='timeline-title'>
                                FREELANCER IN FIVEER
                              </h4>

                              <p className='timeline-text'> One of my favourites' - freelancing has been on the game since the start of my coding journey. I have worked in fiveer and delivered more than 275 projects in a span of one and half years receiving five-star ratings in 99% of the delivered projects.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* The services section starts here */}
          <section className='service-section' id='Services'>
            <div className="container">
              <div className="row">
                <div className="section-title padding-left-15">
                  <h2>Services</h2>
                </div>
              </div>

              <div className="row">
                <div className="service-item">
                  <div className="service-item-inner">
                    <div className="icon">
                      <i className='fa fa-mobile-alt'></i>
                    </div>

                    <h4>WEB DESIGN</h4>
                    <p>I create and design cool and beautiful websites meeting the international standards of coding. I also deliver websites and any work on time. The languages used are based on the preferences of the customer</p>
                  </div>
                </div>

                <div className="service-item padding-left-15">
                  <div className="service-item-inner">
                    <div className="icon">
                      <i className='fa fa-laptop-code'></i>
                    </div>

                    <h4>SOFTWARE DEVELOPMENT</h4>
                    <p>Any demand in the society of a software is my work - solving a problem is key. Based on the demand of the problem, I work my best to meet what it needs and make sure we persecute the problem.</p>
                  </div>
                </div>

                <div className="service-item padding-left-15">
                  <div className="service-item-inner">
                    <div className="icon">
                      <i className='fa fa-palette'></i>
                    </div>

                    <h4>DATABASE MANAGEMENT</h4>
                    <p>On the databases end, I create and manage databases from small to large scale firms. You can choose the mechanism for building your database and give recomendations and suggestions.</p>
                  </div>
                </div>

                <div className="service-item">
                  <div className="service-item-inner">
                    <div className="icon">
                      <i className='fa fa-code'></i>
                    </div>

                    <h4>TUTORING</h4>
                    <p>Tutoring is what I also offer as a service. I have been a tutor in fiveer for quite long and have earned badges of being the best in the industry. I also do personal one-to-one tutoring whenever needed.</p>
                  </div>
                </div>

                <div className="service-item padding-left-15">
                  <div className="service-item-inner">
                    <div className="icon">
                      <i className='fa fa-search'></i>
                    </div>

                    <h4>PODCASTING</h4>
                    <p>I run an episode in spotify about mental transformation. You can feel free to follow "Mental  Transformation by Mr. Crescent". It has podcasts to help you grow mentally and become the better version of yourself.</p>
                  </div>
                </div>

                <div className="service-item padding-left-15">
                  <div className="service-item-inner">
                    <div className="icon">
                      <i className='fa fa-bullhorn'></i>
                    </div>

                    <h4>Mentor</h4>
                    <p>I together with my team appreciate raising a generation in both general life and coding journey together with tech ideas. I have a team that can help mentor you even to a personal level if need be.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* The services section ends here */}

          {/* The portfolio section starts here */}
          <section className='portfolio-section padding-left-15' id='Portfolio'>
            <div className="container">
              <div className="row">
                <div className="section-title padding-left-15">
                  <h2>Portfolio</h2>
                </div>
              </div>

              <div className="row">
                <div className="portfolio-heading">
                  <h2>My Last Projects:</h2>
                </div>
              </div>

              <div className='images-portfolio'>
              <div className="row">
                <div className="portfolio-item">
                  <div className="portfolio-item-inner">
                    <div className="portfolio-img">
                      <img src={portfolioImage1} alt="icon-1" />
                    </div>
                  </div>

                </div>
              </div>
              <div className="row">
                <div className="portfolio-item">
                  <div className="portfolio-item-inner">
                    <div className="portfolio-img">
                     <img src={portfolioImage2} alt="icon-2" />
                    </div>
                  </div>

                </div>
              </div>
              <div className="row">
                <div className="portfolio-item">
                  <div className="portfolio-item-inner">
                    <div className="portfolio-img">
                     <img src={portfolioImage3} alt="icon-3" />
                    </div>
                  </div>

                </div>
              </div>
              <div className="row">
                <div className="portfolio-item">
                  <div className="portfolio-item-inner">
                    <div className="portfolio-img">
                     <img src={portfolioImage4} alt="icon-4"/>
                    </div>
                  </div>

                </div>
              </div>
              <div className="row">
                <div className="portfolio-item">
                  <div className="portfolio-item-inner">
                    <div className="portfolio-img">
                     <img src={portfolioImage5} alt="icon-5" />
                    </div>
                  </div>

                </div>
              </div>
              <div className="row">
                <div className="portfolio-item">
                  <div className="portfolio-item-inner">
                    <div className="portfolio-img">
                     <img src={portfolioImage6} alt="icon-6" />
                    </div>
                  </div>

                </div>
              </div>
              </div>
            </div>
          </section>
          {/* The portfolio section ends here */}

          {/* CONTACT SECTION STARTS HERE */}
          <section className='contact-section' id='Contact'>
            <div className="container">
              <div className="row padding-left-15">
                <div className="section-title padding-left-15">
                  <h2>Contact Me</h2>
                </div>
              </div>
              <h3 className="contact-title padding-left-15">Do you have any questions?</h3>
              <h4 className='contact-sub-title padding-left-15'>I'M AT YOUR SERVICES</h4>
              <div className="row">
                <div className="contact-info-item padding-left-15">
                  <div className="icon"><i className='fa fa-phone'></i></div>
                  <h4>Call Us On</h4>
                  <p>+254 716756641</p>
                </div>

                <div className="contact-info-item padding-left-15">
                  <div className="icon"><i className='fa fa-map-marker-alt'></i></div>
                  <h4>Office</h4>
                  <p>Nairobi</p>
                </div>

                <div className="contact-info-item padding-left-15">
                  <div className="icon"><i className='fa fa-envelope'></i></div>
                  <h4>Email</h4>
                  <p>meshcrescent@gmail.com</p>
                </div>

                <div className="contact-info-item padding-left-15">
                  <div className="icon"><i className='fa fa-globe-europe'></i></div>
                  <h4>Website</h4>
                  <p>www.mrcrescent.com</p>
                </div>
              </div>
              <h3 className="contact-title padding-left-15">SEND ME AN EMAIL</h3>
              <h4 className='contact-sub-title padding-left-15'>I'M VERY RESPONSIVE TO MESSAGES</h4>
              <div className="row">
                <div className="contact-form padding-left-15">
                  <div className="row">
                    <div className="form-item padding-left-15 col-6">
                      <div className="form-group">
                        <input type="text" placeholder='Name' className='form-control'/>
                      </div>
                    </div>

                    <div className="form-item padding-left-15 col-6">
                      <div className="form-group">
                        <input type="email" placeholder='Email' className='form-control'/>
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="form-item padding-left-15 col-12">
                      <div className="form-group">
                        <input type="text" placeholder='Subject' className='form-control'/>
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="form-item padding-left-15 col-12">
                      <div className="form-group">
                        <textarea name="" className='form-control' id='' placeholder='Message'></textarea>
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="form-item padding-left-15 col-12">
                      <button type='submit' className='btn'>Send Message</button>
                    </div>
                  </div>
                  
                </div>
              </div>
            </div>
          </section>
          {/* CONTACT SECTION ENDS HERE */}
        </div>
      </div>
    </div>
  )
}

export default MainContainer