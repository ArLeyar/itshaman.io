<template>
  <div class="container">
    <!-- White frame edges -->
    <div class="frame">
      <div class="frame-corner frame-top-left"></div>
      <div class="frame-corner frame-top-right"></div>
      <div class="frame-corner frame-bottom-left"></div>
      <div class="frame-corner frame-bottom-right"></div>
      <div class="frame-edge frame-top"></div>
      <div class="frame-edge frame-bottom"></div>
      <div class="frame-edge frame-left"></div>
      <div class="frame-edge frame-right"></div>
    </div>

    <!-- Scanline effect -->
    <div class="scanline"></div>

    <!-- Grid background -->
    <div class="grid"></div>

    <div class="glow-wrapper">
      <h1 class="title">
        <span class="letter" v-for="(letter, index) in letters" :key="index" :style="{ animationDelay: `${index * 0.1}s` }">
          {{ letter }}
        </span>
      </h1>
      <div class="subtitle">coming soon</div>
      <div class="pulse-ring"></div>
    </div>

    <div class="particles">
      <div class="particle" v-for="i in 30" :key="i" :style="getParticleStyle(i)"></div>
    </div>
  </div>
</template>

<script setup>
const text = 'itshaman.io';
const letters = text.split('');

const getParticleStyle = (index) => {
  const randomX = Math.random() * 100;
  const randomY = Math.random() * 100;
  const randomDelay = Math.random() * 5;
  const randomDuration = 3 + Math.random() * 4;

  return {
    left: `${randomX}%`,
    top: `${randomY}%`,
    animationDelay: `${randomDelay}s`,
    animationDuration: `${randomDuration}s`
  };
};
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: radial-gradient(ellipse at center, #0a0a0a 0%, #000 70%);
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

/* White frame edges */
.frame {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 10;
}

.frame-corner {
  position: absolute;
  width: 60px;
  height: 60px;
  border: 2px solid rgba(255, 255, 255, 0.8);
  opacity: 0;
  animation: frameAppear 1s ease-out 0.5s forwards;
}

.frame-top-left {
  top: 20px;
  left: 20px;
  border-right: none;
  border-bottom: none;
  animation-delay: 0.5s;
}

.frame-top-right {
  top: 20px;
  right: 20px;
  border-left: none;
  border-bottom: none;
  animation-delay: 0.6s;
}

.frame-bottom-left {
  bottom: 20px;
  left: 20px;
  border-right: none;
  border-top: none;
  animation-delay: 0.7s;
}

.frame-bottom-right {
  bottom: 20px;
  right: 20px;
  border-left: none;
  border-top: none;
  animation-delay: 0.8s;
}

.frame-edge {
  position: absolute;
  background: linear-gradient(90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.2) 50%,
    transparent 100%);
  opacity: 0;
  animation: frameAppear 1s ease-out 1s forwards;
}

.frame-top {
  top: 20px;
  left: 100px;
  right: 100px;
  height: 1px;
}

.frame-bottom {
  bottom: 20px;
  left: 100px;
  right: 100px;
  height: 1px;
}

.frame-left {
  left: 20px;
  top: 100px;
  bottom: 100px;
  width: 1px;
  background: linear-gradient(180deg,
    transparent 0%,
    rgba(255, 255, 255, 0.2) 50%,
    transparent 100%);
}

.frame-right {
  right: 20px;
  top: 100px;
  bottom: 100px;
  width: 1px;
  background: linear-gradient(180deg,
    transparent 0%,
    rgba(255, 255, 255, 0.2) 50%,
    transparent 100%);
}

/* Scanline effect */
.scanline {
  position: absolute;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.1) 20%,
    rgba(255, 255, 255, 0.3) 50%,
    rgba(255, 255, 255, 0.1) 80%,
    transparent 100%);
  box-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
  animation: scan 4s ease-in-out infinite;
  z-index: 5;
}

/* Grid background */
.grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
  background-size: 50px 50px;
  opacity: 0;
  animation: fadeIn 2s ease-in 1.5s forwards;
  z-index: 1;
}

.glow-wrapper {
  position: relative;
  z-index: 2;
  text-align: center;
}

.title {
  font-size: clamp(2.5rem, 10vw, 6rem);
  font-weight: 200;
  letter-spacing: 0.15em;
  color: #fff;
  text-shadow:
    0 0 10px rgba(255, 255, 255, 0.9),
    0 0 20px rgba(255, 255, 255, 0.7),
    0 0 30px rgba(255, 255, 255, 0.5),
    0 0 40px rgba(255, 255, 255, 0.3),
    0 0 80px rgba(255, 255, 255, 0.1);
  animation: pulse 4s ease-in-out infinite;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
}

.letter {
  display: inline-block;
  opacity: 0;
  animation: letterAppear 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  cursor: pointer;
}

.letter:hover {
  transform: translateY(-10px) scale(1.2) rotateZ(5deg);
  text-shadow:
    0 0 20px rgba(255, 255, 255, 1),
    0 0 40px rgba(255, 255, 255, 0.8),
    0 0 60px rgba(255, 255, 255, 0.6);
  animation: letterBounce 0.6s ease-in-out;
}

@keyframes letterBounce {
  0%, 100% {
    transform: translateY(-10px) scale(1.2) rotateZ(5deg);
  }
  50% {
    transform: translateY(-15px) scale(1.3) rotateZ(-5deg);
  }
}

.subtitle {
  margin-top: 2.5rem;
  font-size: clamp(0.9rem, 2.5vw, 1.2rem);
  font-weight: 200;
  letter-spacing: 0.4em;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  opacity: 0;
  animation: fadeIn 1.5s ease-in 1.5s forwards;
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
}

.pulse-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 200px;
  height: 200px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  opacity: 0;
  animation: ringPulse 3s ease-out infinite;
}

.particles {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  pointer-events: none;
}

.particle {
  position: absolute;
  width: 3px;
  height: 3px;
  background: radial-gradient(circle, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.3) 70%, transparent 100%);
  border-radius: 50%;
  box-shadow:
    0 0 10px rgba(255, 255, 255, 0.9),
    0 0 20px rgba(255, 255, 255, 0.5);
  animation: float infinite ease-in-out;
}

/* Animations */
@keyframes pulse {
  0%, 100% {
    text-shadow:
      0 0 10px rgba(255, 255, 255, 0.9),
      0 0 20px rgba(255, 255, 255, 0.7),
      0 0 30px rgba(255, 255, 255, 0.5),
      0 0 40px rgba(255, 255, 255, 0.3),
      0 0 80px rgba(255, 255, 255, 0.1);
  }
  50% {
    text-shadow:
      0 0 20px rgba(255, 255, 255, 1),
      0 0 30px rgba(255, 255, 255, 0.9),
      0 0 40px rgba(255, 255, 255, 0.7),
      0 0 60px rgba(255, 255, 255, 0.5),
      0 0 100px rgba(255, 255, 255, 0.3);
  }
}

@keyframes letterAppear {
  0% {
    opacity: 0;
    transform: translateY(30px) rotateX(90deg);
  }
  100% {
    opacity: 1;
    transform: translateY(0) rotateX(0deg);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes frameAppear {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes scan {
  0% {
    top: -10%;
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    top: 110%;
    opacity: 0;
  }
}

@keyframes ringPulse {
  0% {
    opacity: 0.5;
    transform: translate(-50%, -50%) scale(0.5);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(2);
  }
}

@keyframes float {
  0%, 100% {
    transform: translate(0, 0);
    opacity: 0.3;
  }
  25% {
    transform: translate(10px, -20px);
    opacity: 0.7;
  }
  50% {
    transform: translate(-5px, -40px);
    opacity: 1;
  }
  75% {
    transform: translate(-15px, -20px);
    opacity: 0.7;
  }
}

@media (max-width: 768px) {
  .title {
    letter-spacing: 0.08em;
  }

  .subtitle {
    letter-spacing: 0.25em;
  }

  .frame-corner {
    width: 40px;
    height: 40px;
  }

  .frame-top-left,
  .frame-top-right {
    top: 10px;
  }

  .frame-bottom-left,
  .frame-bottom-right {
    bottom: 10px;
  }

  .frame-top-left,
  .frame-bottom-left {
    left: 10px;
  }

  .frame-top-right,
  .frame-bottom-right {
    right: 10px;
  }

  .frame-top,
  .frame-bottom {
    left: 60px;
    right: 60px;
  }

  .frame-left,
  .frame-right {
    top: 60px;
    bottom: 60px;
  }
}
</style>

<style>
/* Global styles to ensure no white edges */
html, body, #__nuxt {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  background: #000;
  overflow: hidden;
}
</style>
