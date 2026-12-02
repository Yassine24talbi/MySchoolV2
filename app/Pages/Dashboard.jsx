"use client";
import "./pages.css";
import SplitText from "@/components/SplitText";
import AnimatedContent from "@/components/AnimatedContent"
import CountUp from "@/components/Countup";
import { Education,Glasses,DoorOpenAlt,Book } from "@boxicons/react";

export default function Dashboard() {
  const cubesData = [
    { title: "Total Students", count: 150 , icon: <Education className="icons"/> },
    { title: "Total Teachers", count: 12, icon: <Glasses className="icons"/> },
    { title: "Total Classes", count: 17, icon: <DoorOpenAlt className="icons"/> },
    { title: "Total Subjects", count: 7, icon: <Book className="icons"/> },
  ];
  return (
    <div className="content">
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
              <h1>{cube.title} {cube.icon}</h1>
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
            </div>
          ))}
        </div>
      </AnimatedContent>
    </div>
  );
}
