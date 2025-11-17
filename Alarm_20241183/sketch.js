let button;
let input;
let input1;
let input2;

let alarms = []; 
let sound;
let stopButton;

let isPlaying = false;

function setup(){
  createCanvas(400,400);
  input=createInput();
  input.position(100,100);
  input1=createInput();
  input1.position(100,120);
  input2=createInput();
  input2.position(100,140);
  button=createButton('입력');
  button.position(300,130);
  button.mousePressed(ok);

  stopButton = createButton('알람 끄기');
  stopButton.position(300,175);
  stopButton.mousePressed(stopAlarm);

  userStartAudio(); 
}

function draw(){
  background(220);

  let h = hour();
  let m = minute();
  let s = second();
  textSize(24);
  textAlign(CENTER, CENTER);
  text("현재 시각: " + h + ":" + m + ":" + s, width/2, 50);

  for (let i = alarms.length - 1; i >= 0; i--) {
    let a = alarms[i];

    if (h === a.h && m === a.m && s === a.s) {

      if (!isPlaying) {
        sound.play();
        isPlaying = true;
      }

      alert("알람! " + a.h + ":" + a.m + ":" + a.s);

      alarms.splice(i, 1); 
    }
  }

  showAlarms();
}

function stopAlarm() {
  if (sound && isPlaying) {
    sound.stop();
    isPlaying = false;
  }
}

function ok(){
  let alarmH = int(input.value());
  let alarmM = int(input1.value());
  let alarmS = int(input2.value());

  alarms.push({h: alarmH, m: alarmM, s: alarmS});

  alert("알람 설정됨: " + alarmH + ":" + alarmM + ":" + alarmS);
}

function preload(){
  sound = loadSound('Fireflies.mp3');
}

function showAlarms() {
  textAlign(LEFT);
  textSize(16);
  fill(0);
  text("설정된 알람 목록:", 20, 190);

  for (let i = 0; i < alarms.length; i++) {
    let a = alarms[i];
    text(a.h + " : " + a.m + " : " + a.s, 20, 210 + i * 20);
  }
}
