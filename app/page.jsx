'use client';

import WebThreads from '../components/BackGround';
import RubberSegment from '../components/SlidBar';
import './style.module.css';

export default function Home() {
  return (
    <div className='Contianer'>
    <div className='Background'>
      <WebThreads/>
    </div>
    <RubberSegment
      items={['Dashboard','Students','Teachers','Classes','Subjects']}
      defaultValue="Dashboard"
      onChange={(value, index) => console.log(value, index)}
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
    </div>
  );
}
