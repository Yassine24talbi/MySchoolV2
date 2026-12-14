'use client';
import './pages.css'
import SplitText from '@/components/SplitText'
import AnimatedContent from "@/components/AnimatedContent";
import { Education, Glasses, DoorOpenAlt, Book ,ArrowOutRightSquareHalf, Sun} from "@boxicons/react";


export default function Teachers() {

  return (
        <>
      <div className="page-title">
        <SplitText
          text="Teachers"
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
        </AnimatedContent>
      </div>
    </>
  );
}
