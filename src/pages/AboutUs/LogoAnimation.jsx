import React, { useEffect, useRef } from 'react';
import './LogoAnimation.css';

const LogoAnimation = () => {
  const pathERef = useRef(null);
  const pathRRef = useRef(null);
  const pathORef = useRef(null);
  const pathXRef = useRef(null);

  useEffect(() => {
    const pathE = pathERef.current;
    const pathR = pathRRef.current;
    const pathO = pathORef.current;
    const pathX = pathXRef.current;
    const lengthE = pathE.getTotalLength();
    const lengthR = pathR.getTotalLength();
    const lengthO = pathO.getTotalLength();
    const lengthX = pathX.getTotalLength();

    pathE.style.strokeDasharray = lengthE;
    pathE.style.strokeDashoffset = lengthE;

    pathR.style.strokeDasharray = lengthR;
    pathR.style.strokeDashoffset = lengthR;

    pathO.style.strokeDasharray = lengthO;
    pathO.style.strokeDashoffset = lengthO;

    pathX.style.strokeDasharray = lengthX;
    pathX.style.strokeDashoffset = lengthX;

    function animatePath() {
      pathE.style.transition = 'stroke-dashoffset 4s linear';
      pathE.style.strokeDashoffset = '0';

      setTimeout(() => {
        pathR.style.transition = 'stroke-dashoffset 2s linear';
        pathR.style.strokeDashoffset = '0';

        setTimeout(() => {
          pathO.style.transition = 'stroke-dashoffset 2s linear';
          pathO.style.strokeDashoffset = '0';

          setTimeout(() => {
            pathX.style.transition = 'stroke-dashoffset 2s linear';
            pathX.style.strokeDashoffset = '0';

            setTimeout(() => {
              pathE.style.transition = 'none';
              pathE.style.strokeDashoffset = lengthE;
              pathR.style.transition = 'none';
              pathR.style.strokeDashoffset = lengthR;
              pathO.style.transition = 'none';
              pathO.style.strokeDashoffset = lengthO;
              pathX.style.transition = 'none';
              pathX.style.strokeDashoffset = lengthX;
              setTimeout(animatePath, 100);  // Restart animation
            }, 2000);  // Duration of the 'x' animation
          }, 2000);  // Duration of the 'o' animation
        }, 2000);  // Duration of the 'r' animation
      }, 4000);  // Duration of the 'E' animation
    }

    animatePath();
  }, []);

  return (
    <div className="logo-animation">
      <svg viewBox="0 0 400 200" className="letters">
        <path
          ref={pathERef}
          d="
            M 50,20
            L 50,180
            L 150,180
            L 150,160
            L 70,160
            L 70,120
            L 140,120
            L 140,100
            L 70,100
            L 70,40
            L 150,40
            L 150,20
            L 50,20
          "
          fill="none"
          stroke="white"
          strokeWidth="4"
        />
        <path
          ref={pathRRef}
          d="
            M 160,100
            L 160,160
            L 170,160
            L 170,130
            Q 170,110 190,110
            L 190,100
            Q 170,100 160,100
          "
          fill="none"
          stroke="white"
          strokeWidth="4"
        />
        <path
          ref={pathORef}
          d="
            M 220,130
            Q 220,100 250,100
            Q 280,100 280,130
            Q 280,160 250,160
            Q 220,160 220,130
          "
          fill="none"
          stroke="white"
          strokeWidth="4"
        />
        <path
          ref={pathXRef}
          d="
            M 300,100
            L 340,160
            M 340,100
            L 300,160
          "
          fill="none"
          stroke="white"
          strokeWidth="4"
        />
      </svg>
    </div>
  );
};

export default LogoAnimation;
