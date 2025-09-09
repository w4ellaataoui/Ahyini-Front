import Image from "next/image";
import { Game as GameType } from "phaser";
import React, { useEffect, useState } from "react";
import { useMutation } from "@apollo/client";
import { SUBMIT_GAME } from "../../graphql/mutations/games";
import spinner from "../../public/img/spinner.gif";

const Demo = ({ id }: { id: Number }) => {
  const isDevelopment = process?.env?.NODE_ENV === "development";
  const [game, setGame] = useState<GameType>();
  const [submitGame, { loading }] = useMutation(SUBMIT_GAME);

  useEffect(() => {
    async function initPhaser() {
      const Phaser = await import("phaser");
      const { default: Preloader } = await import("./scenes/Preloader");
      const { default: Main } = await import("./scenes/Main");
      const gameConfig: Phaser.Types.Core.GameConfig = {
        type: Phaser.AUTO,
        title: "demo game",
        parent: "game-content",
        backgroundColor: "#000",
        scale: {
          width: 800,
          height: 600,
        },
        render: {
          roundPixels: true,
        },
        physics: {
          default: "arcade",
          arcade: {
            debug: isDevelopment,
            gravity: { y: 200 },
          },
        },
        scene: [Preloader, Main],
      };
      const phaserGame = new Phaser.Game(gameConfig);
      //@ts-ignore
      phaserGame.config.gameId = id;
      //@ts-ignore

      phaserGame.config.submitGame = submitGame;

      setGame(phaserGame);
    }
    initPhaser();
  }, [id, isDevelopment, submitGame]);

  return (
    <>
      <div id="game-content" key="game-content" className="game-wrapper">
        {!game && (
          <div className="spinner">
            <Image src={spinner} alt="spinner"></Image>
          </div>
        )}
      </div>
    </>
  );
};
export default Demo;
