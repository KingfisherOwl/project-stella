import "./MapPage.css";
import { useState } from "react";

function MapPage() {
  //星をランダム配置
  const [stars] = useState(() => {
    return Array.from({ length: 200 }, (_, index) => ({
      id: index,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * (3 - 1) + 1,
      opacity: Math.random() * (1 - 0.2) + 0.2
    }));
  })
  //ステージ情報
  const galaxies =
    [
      {
        id: 1,
        name: "青の銀河",
        color1: "#234d91B3",
        color2: "#7543a8B3",
        spaces: [
          {
            id: 0,
            x: 15,
            y: 80,
            type: "start"
          },
          {
            id: 1,
            x: 13,
            y: 50,
            type: "coin"
          },
          {
            id: 2,
            x: 35,
            y: 20,
            type: "item"
          },
          {
            id: 3,
            x: 50,
            y: 50,
            type: "coin"
          },
          {
            id: 4,
            x: 65,
            y: 75,
            type: "battle"
          },
          {
            id: 5,
            x: 85,
            y: 55,
            type: "coin"
          },
          {
            id: 6,
            x: 90,
            y: 15,
            type: "goal"
          },
        ]
      },
      {
        id: 2,
        name: "赤の銀河",
        color1: "#ff333366",
        color2: "#cc339980",
        spaces: [
          {
            id: 0,
            x: 15,
            y: 80,
            type: "start"
          },
          {
            id: 1,
            x: 13,
            y: 50,
            type: "coin"
          },
          {
            id: 2,
            x: 50,
            y: 20,
            type: "item"
          },
          {
            id: 3,
            x: 50,
            y: 50,
            type: "coin"
          },
          {
            id: 4,
            x: 75,
            y: 75,
            type: "battle"
          },
          {
            id: 5,
            x: 80,
            y: 50,
            type: "coin"
          },
          {
            id: 6,
            x: 90,
            y: 15,
            type: "goal"
          },
        ]
      },
      {
        id: 3,
        name: "緑の銀河",
        color1: "#00ffcc4D",
        color2: "#0075c280",
        spaces: [
          {
            id: 0,
            x: 15,
            y: 80,
            type: "start"
          },
          {
            id: 1,
            x: 13,
            y: 50,
            type: "coin"
          },
          {
            id: 2,
            x: 50,
            y: 20,
            type: "item"
          },
          {
            id: 3,
            x: 50,
            y: 50,
            type: "coin"
          },
          {
            id: 4,
            x: 75,
            y: 75,
            type: "battle"
          },
          {
            id: 5,
            x: 80,
            y: 50,
            type: "coin"
          },
          {
            id: 6,
            x: 90,
            y: 15,
            type: "goal"
          },
        ]
      }
    ]

  //今どのステージにいるか
  const [stageIndex, setStageIndex] = useState(0);
  const currentGalaxy = galaxies[stageIndex];
  console.log(currentGalaxy.spaces);
  return (
    <div className="map-page">
      <button className="stage-test-button" onClick={() => setStageIndex(prev => (prev + 1) % galaxies.length)}>切り替え</button>
      {/*星雲*/}
      <div
        className="galaxy-background"
        style={{
          "--nebula-color-1": currentGalaxy.color1,
          "--nebula-color-2": currentGalaxy.color2
        }}>
        {stars.map(star => (
          <div
            key={star.id}
            className="star"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: `${star.opacity}`,
              /*boxShadow:star.size >= 2.5 ? "0 0 3px 1px #ffffff" : "none"*/
            }} />
        ))}
      </div>
      {/*マス*/}
      <div
        className="map-spaces">
        {currentGalaxy.spaces.map(space => (
          <div
            key={space.id}
            className= {`map-space ${space.type}`}
            style={{
              left: `${space.x}%`,
              top: `${space.y}%`,
            }} />
        ))}
      </div>
    </div>

  );
}

export default MapPage;