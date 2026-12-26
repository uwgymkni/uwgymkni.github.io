/* 1. Klasse: welche Übungsstation im Zahlenwald zu welcher Lernseite gehört. Gebraucht von modul.js und schritte.js */
window.KL1 = Object.fromEntries((`nz-s2 b3,nz-s3 b2,nz-s4 b2,nz-s6 b4,nz-s7 b4,nz-s8 b4,nz-s9 b1,nz-s10 b1,nz-s11 b1,nz-s12 b1,nz-s13 b5,nz-s14 b5,nz-s15 b5,` +
  `rz-a2 h1,rz-a3 h4,rz-a4 h2,rz-b1 h1,rz-b2 h5,rz-b3 h6,rz-c1 r1,rz-c2 r3,rz-cu r6,rz-c3 r5,rz-c4 r2,rz-d1 d1,rz-d2 d3,rz-d3 d3,rz-d4 d4,rz-d5 d5,rz-d7 d6,rz-d8 d7,rz-hr d9,` +
  `rz-e0 t1,rz-e1 t2,rz-e2 h8,rz-e3 t5,rz-e4 d8,rz-bt h3,rz-f1 h3,rz-f2 h3,rz-f3 h9,rz-f4 h3,rz-f5 h3,rz-k1 k2,rz-k2 k1,rz-k3 k1,rz-k4 k3,rz-k5 k8,rz-k6 r4,rz-k7 k9,rz-hk k10,rz-e5 k5,` +
  `geo-s1 g1,geo-s2 g2,geo-s3 g1,geo-n1 g4,geo-n2 g3,geo-n3 g4,geo-n4 g3,geo-n5 g3,geo-p1 g5,geo-p2 g5,geo-ph g5,geo-k1 g6,geo-k2 g7,geo-k3 g8,geo-k4 g6,geo-kh g7,geo-c1 g9,geo-c2 g9,geo-c3 g9,geo-c4 g10,geo-ch g9,geo-cf g10,` +
  `br-d1 p1,br-d2 p2,br-d3 p3,br-d4 p4,br-d5 p4,br-d6 p5,br-d7 p6,br-d8 p7,br-t p7,br-f p6,br-e p7,dz-d1 z1,dz-d2 z1,dz-d3 z2,dz-d4 z2,dz-d5 z3,dz-d6 z4,dz-df z2,` +
  `rd-r1 z5,rd-r2 z5,rd-r3 z5,rd-r4 z6,rd-r5 z6,rd-r6 z6,rd-r7 z7,rd-r8 z7,rd-r9 z7,rd-r10 z8,rd-r11 z8,rd-rh z9,rd-rf z8,rd-re z8,gr-g1 m2,gr-g2 m1,gr-g3 m3,gr-g4 m4,gr-g5 m4,gr-g6 m5,gr-g7 m6,gr-t m6,` +
  `st-s1 s1,st-s2 s2,st-s3 s3,st-s4 s5,st-s5 s6,va-v1 x1,va-v2 x3,va-v3 x4,va-t x5,va-v4 x6,fi-j1 f1,fi-j2 f2,fi-j3 f3,fi-j4 f4,fi-j5 f5,fi-j6 f6,fi-t f5,ko-k1 q1,ko-k2 q2,ko-k3 q3,ko-k4 q4,ko-k5 q5,ko-k6 q6,ko-k7 q7,ko-t q7`).split(',').map(x => x.split(' ')));
