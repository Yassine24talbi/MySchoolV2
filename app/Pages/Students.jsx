'use client';
import './pages.css'
import SplitText from '../../components/SplitText'

export default function Students() {

  return (
        <div className="content">
      <SplitText
        text="MySchool - Students"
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
    </div>
  );
}
