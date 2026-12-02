"use client";

import "./style.module.css";
import { useState } from "react";

import { User,ArrowOutRightSquareHalf,Sun } from "@boxicons/react";

import RubberSegment from "../components/SlidBar";
import SplitText from "../components/SplitText";
import AnimatedContent from "../components/AnimatedContent";

import Dashboard from "../app/Pages/Dashboard";
import Students from "../app/Pages/Students";
import Teachers from "../app/Pages/Teachers";
import Classes from "../app/Pages/Classes";
import Subjects from "../app/Pages/Subjects";

export default function Home() {
  const [activeTab, SetActiveTab] = useState("Dashboard");

  const tabs = {
    Dashboard,
    Students,
    Teachers,
    Classes,
    Subjects,
  };
  const ActiveComponent = tabs[activeTab];

  return (
    <div className="Contianer">
      <nav>
        <div className="upperbar">
          <div className="short-action">
            <Sun />
            <ArrowOutRightSquareHalf />
          </div>
          <div className="short-user">
            <span className="usericon">
              <User/>
            </span>
            <p className="userId">#USR-1</p>
            <h1 className="userName">Yassine Talbi</h1>
          </div>
        </div>
        <RubberSegment
        items={Object.keys(tabs)}
        defaultValue="Dashboard"
        className="navlist"
        onChange={(value) => SetActiveTab(value)}
        trackColor="#27272a"
        thumbColor="#fafafa"
        textColor="#fafafa"
        activeTextColor="#18181b"
        size="md"
        radius={10}
        inset={3}
        equalSlots
        stretch={100}
        squash={3}
        speed={1}
        glide={75}
        draggable
        preset="periods"
        disabled={false}
        />
      </nav>
      <main>
        <AnimatedContent
          distance={100}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={0}
          stagger={0.08}
          threshold={0.1}
          className="AnimatedContent"
        >
          <ActiveComponent />
        </AnimatedContent>
      </main>
    </div>
  );
}
