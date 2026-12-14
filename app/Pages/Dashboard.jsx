"use client";
import { useState, useEffect } from "react";

import "./pages.css";
import SplitText from "@/components/SplitText";
import AnimatedContent from "@/components/AnimatedContent";
import HorizontalBarChart from "@/components/BarChart";
import CountUp from "@/components/Countup";
import TiltedCard, { TiltedCardLayer } from "@/components/TiltedCard";
import {
  Education,
  Glasses,
  DoorOpenAlt,
  Book,
  ArrowOutRightSquareHalf,
  Sun,
  Command,
  SwapHorizontal,
  CaretLeft,
  CaretRight,
} from "@boxicons/react";

export default function Dashboard() {
  function getMonthDays(year, month) {
    const totalDays = new Date(year, month + 1, 0).getDate();

    return Array.from({ length: totalDays }, (_, i) => i + 1);
  }

  const [Today, SetToday] = useState(null)
  const [Year, SetYear] = useState(null)
  const [Month, SetMonth] = useState(null)
  const [Day, Setday] = useState(null)
  useEffect(() => {
    const today = new Date();
    SetToday(today);
    SetYear(today.getFullYear());
    SetMonth(today.getMonth());
    Setday(today.getDate());
  }, []);

  const Events = [
    {
      date: "01-17-2027",
      title: "Metting all teachers",
      Place: "Classe 11",
      Houre: "10:30h"
    },
    {
      date: "05-07-2027",
      title: "Introduct the new planning",
      Place: "Classe 15",
      Houre: "9:30h"
    },
    {
      date: "12-27-2026",
      title: "Its the BirthDay of owr devloper Yassine Talbi",
      Place: "Home",
      Houre: "20:30h"
    },

  ]
  const cubesData = [
    {
      title: "Total Students",
      count: 150,
      icon: <Education />,
    },
    { title: "Total Teachers", count: 12, icon: <Glasses /> },
    {
      title: "Total Classes",
      count: 17,
      icon: <DoorOpenAlt />,
    },
    { title: "Total Subjects", count: 7, icon: <Book /> },
  ];
  return (
    <>
      <div className="page-title">
        <SplitText
          text="Dashboard"
          className="text-2xl font-semibold text-center Splittext"
          effect="rise"
          splitType="chars"
          delay={50}
          duration={1.25}
          staggerFrom="start"
          trigger="view"
          hoverEffect="lift"
          loop={false}
          loopDelay={1.5}
          mask={false}
          threshold={0.1}
          rootMargin="-100px"
          textAlign="center"
        />
        <div className="short-action">
          <Sun />
          <ArrowOutRightSquareHalf />
        </div>
      </div>
      <div className="content">
        <AnimatedContent
          distance={100}
          direction="vertical"
          duration={1.5}
          ease="power3.out"
          blur={0}
          stagger={0.08}
          threshold={0.1}
          className="AnimatedContent"
        >
          <div className="fixedcubes">
            {cubesData.map((cube, index) => (
              <div className={`cubes cube${index}`} key={index}>
                <span className="icons">{cube.icon}</span>
                <CountUp
                  from={0}
                  to={cube.count}
                  mode="count"
                  easing="easeOut"
                  format="standard"
                  separator=","
                  prefix=""
                  suffix=""
                  direction="up"
                  duration={1}
                  delay={0.2}
                  trigger="view"
                  replayOnHover
                  className="count-up-text"
                  style={{ fontSize: "1.6rem", fontWeight: 700 }}
                />

                <h3>
                  {cube.title}
                </h3>
              </div>
            ))}
          </div>
          <div className="carousel-container">
            <div className="carousel">
              <span className="chart-title">Classes Size</span>
              <HorizontalBarChart />
            </div>

            <TiltedCard
              imageSrc="https://images.unsplash.com/photo-1778849097774-0ab2a873a858?w=900&q=80&auto=format&fit=crop"
              altText="Sunset clouds"
              containerHeight="97%"
              containerWidth="97%"
              imageHeight="97%"
              imageWidth="97%"
              rotateAmplitude={7}
              scaleOnHover={1.02}
              glare={0.5}
              shadow={0.5}
              backContent={
                <div style={{ padding: 20, color: "#fff" }}>
                  <Command style={{ position: "absolute", top: 16, left: 16 }} />
                  <ul
                    style={{
                      listStyle: "none",
                      margin: "44px 0 0",
                      padding: 0,
                      width: "100%",
                    }}
                  >
                    {[
                      "Add Student",
                      "Add Teacher",
                      "Add Class",
                      "Add Subject",
                    ].map((item) => (
                      <li
                        key={item}
                        className="short-action-item"
                        style={{
                          padding: "12px 4px",
                          borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
                          cursor: "pointer",
                        }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              }
            >
              <TiltedCardLayer depth={30}>
                <h3 style={{ fontSize: '1rem', position: 'absolute', left: 20, bottom: 16, color: '#000000', width: '80%', height: 'max-content', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>Short Actions <SwapHorizontal removePadding style={{ border: '1px solid rgba(255, 255, 255, 0.15)', borderRadius: '50%', padding: '8px', height: '40px', width: '40px', background: 'var(--secback-color)' }} /></h3>
              </TiltedCardLayer>
            </TiltedCard>
          </div>
          {/* planning theme */}
          <div className="planning-theme">
            <div className="parent">
              <div className="div4">
                <div className="year">
                  <CaretLeft onClick={() => SetYear((previousYear) => (previousYear ?? new Date().getFullYear()) - 1)} />
                  <h1>
                    {Today ? Year : ""}
                  </h1>
                  <CaretRight onClick={() => SetYear((previousYear) => (previousYear ?? new Date().getFullYear()) + 1)} />
                </div>
                <div className="month" style={{ width: '60%' }}>
                  <CaretLeft onClick={() => SetMonth((previosMonth) => (previosMonth ?? new Date().getMonth()) - 1)} />
                  <h1>
                    {Today ? new Date(Year, Month).toLocaleString('en-US', { month: 'short' }) : ""}
                  </h1>
                  <CaretRight onClick={() => SetMonth((previosMonth) => (previosMonth ?? new Date().getMonth()) + 1)} />
                </div>
                <div className="day">
                  <div className="day-name">
                    <h1>Mon</h1>
                    <h1>Tru</h1>
                    <h1>Wed</h1>
                    <h1>Thu</h1>
                    <h1>Fri</h1>
                    <h1>Sat</h1>
                    <h1>Sun</h1>
                  </div>
                  <div className="days">
                    {Today && (
                      <>
                        {Array.from(
                          { length: (new Date(Year, Month, 1).getDay() + 6) % 7 },
                          (_, index) => <h1 key={`empty-${index}`} aria-hidden="true" />
                        )}
                        {getMonthDays(Year, Month).map((day) => (
                          <h1 key={day}><span>{day}</span></h1>
                        ))}
                      </>
                    )}
                  </div>
                </div>

              </div>
              <div className="div5">
                <h1>Events</h1>
                <div className="event-box">
                  {Events.map((ev, index) => (
                    <div className="event" key={index}>
                      <div className="event-date">
                        <p className="month">{new Date(ev.date).toLocaleString('en-US', { month: 'short' })}
                          -
                          {new Date(ev.date).getFullYear()}</p>
                        <p className="day">{new Date(ev.date).getDate()}</p>
                      </div>
                      <div className="event-dit">
                        <div className="extra">
                          <p className="place">Place : {ev.Place}</p>
                          <p className="time">Time : {ev.Houre}</p>
                        </div>
                        <div className="title">{ev.title.length > 40 ? `${ev.title.slice(0, 40)}...` : ev.title}</div>
                      </div>
                    </div>))}
                </div>
              </div>
              <div className="div6">6</div>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </>
  );
}
