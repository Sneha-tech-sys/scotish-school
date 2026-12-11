import React, { useState, useEffect, useRef } from 'react';

const StatsCard = ({ label, value, suffix }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

useEffect(() => {
  if (!value) return;

  let timer;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;

      observer.disconnect();

      setIsVisible(true);

      const target = Number(value);

      let current = 0;

      const duration = 2000;
      const step = Math.max(1, Math.ceil(target / 50));

      timer = setInterval(() => {
        current += step;

        if (current >= target) {
          current = target;
          clearInterval(timer);
        }

        setCount(current);
      }, duration / 50);
    },
    {
      threshold: 0.4,
    }
  );

  if (cardRef.current) {
    observer.observe(cardRef.current);
  }

  return () => {
    observer.disconnect();
    clearInterval(timer);
  };
}, [value]);

  return (
    <div className="stat-item" ref={cardRef}>
      <p className="label">{label}</p>
      <h2 className="value">
        {isVisible ? count : 0} {suffix && <span>{suffix}</span>}
      </h2>
    </div>
  );
};

const Stats = ({facts}) => {
 if (!facts) return null;

  const data = [
    {
      label: "Years",
      value: Number(facts.years),
    },
    {
      label: "Students",
      value: Number(facts.students),
      suffix: "+",
    },
    {
      label: "Employees",
      value: Number(facts.employees),
      suffix: "+",
    },
  ];


  return (
    <div className="stats-wrapper">
      {data.map((item, index) => (
        <StatsCard key={index} {...item} />
      ))}
    </div>
  );
};

export default Stats;
