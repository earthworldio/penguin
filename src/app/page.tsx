"use client";

import { useState, useEffect } from "react";
import YouTube from "react-youtube";
import "./card.css";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [videoEnded, setVideoEnded] = useState(false);
  const [showGift, setShowGift] = useState(false);

  useEffect(() => {
    const imageUrls = ["/videos/invitation.png", "/videos/taotao.png"];

    const imagePromises = imageUrls.map((src) => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = src;
        img.onload = resolve;
        img.onerror = reject;
      });
    });

    const timeoutPromise = new Promise((resolve) => setTimeout(resolve, 5000));

    Promise.race([Promise.all(imagePromises), timeoutPromise])
      .then(() => {
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, []);

  const handleVideoEnd = () => {
    setVideoEnded(true);
  };

  const handleVideoReady = (event: any) => {
    const player = event.target;
    const duration = player.getDuration();
    const stopTime = duration * 0.7;
    setTimeout(() => {
      player.stopVideo();
      handleVideoEnd();
    }, stopTime * 1000);
  };

  const LoadingScreen = () => (
    <div className="loading-screen">
      <div className="spinner"></div>
    </div>
  );

  const InvitationCard = () => {
    const [isOpen, setIsOpen] = useState(false);

    const handleOpenBook = () => {
      setIsOpen(!isOpen);
    };

    return (
      <div className={`book ${isOpen ? "open" : ""}`} onClick={handleOpenBook}>
        <div
          className="cover"
          style={{
            position: "relative",
            border: "2px solid #a67c00",
          }}
        >
          <img
            src="/videos/invitation.png"
            alt="Invitation Cover"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "10px",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              color: "white",
              textAlign: "center",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              padding: "0.5rem 1rem",
              borderRadius: "5px",
              fontWeight: "bold",
            }}
          >
            Click to Open
          </div>
        </div>
        <div
          className="inside"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            padding: "1rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.9)",
              padding: "2rem",
              borderRadius: "15px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
              width: "100%",
            }}
          >
            <h2 style={{ fontSize: "1rem", fontWeight: "bold", color: "#333" }}>
              สุขสันต์วันเกิดนะครับที่รัก
            </h2>
            <p
              style={{ fontSize: "0.75rem", color: "#555", marginTop: "1rem" }}
            >
              ขอให้ที่รักมีความสุขเสมอยิ้มได้ในทุกๆวัน
              <br />
              ขอให้เธอไม่ป่วยเพราะเค้าจะป่วยใจไปด้วย
              <br />
              รักเธอมากนะขอบคุณที่เข้ามาทำให้วันธรรมดาของเค้ามันกลายเป็นวันพิเศษ
              <br />
              เเต้กเเต้ก
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowGift(true);
              }}
              style={{
                marginTop: "2rem",
                padding: "1rem 1.5rem",
                border: "none",
                borderRadius: "50px",
                background: "linear-gradient(135deg, #f0c74c 0%, #a67c00 100%)",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
                boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
              }}
            >
              Open a gift
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-black overflow-hidden">
      {isLoading ? (
        <LoadingScreen />
      ) : (
        <>
          {/* YouTube Player */}
          <YouTube
            videoId="pKVAvLu7fO0"
            opts={{
              height: "100%",
              width: "100%",
              playerVars: {
                autoplay: 1,
                controls: 0,
                rel: 0,
                showinfo: 0,
                mute: 1,
                loop: 0,
              },
            }}
            className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ${
              videoEnded ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
            onReady={handleVideoReady}
          />

          {/* Invitation Content - shows after video ends */}
          {videoEnded && (
            <div className="z-10 flex flex-col items-center justify-center">
              <InvitationCard />
            </div>
          )}

          {/* Gift Modal */}
          {showGift && (
            <div className="gift-modal" onClick={() => setShowGift(false)}>
              <div
                className="gift-modal-content"
                onClick={(e) => e.stopPropagation()}
              >
                <img src="/videos/taotao.png" alt="A special gift" />
                <button
                  className="close-button"
                  onClick={() => setShowGift(false)}
                >
                  X
                </button>
              </div>
              <div
                style={{
                  position: "absolute",
                  top: "100px",
                  left: "50%",
                  width: "100%",
                  transform: "translateX(-50%)",
                  color: "white",
                  fontSize: "2.5rem",
                  fontWeight: "bold",
                  textAlign: "center",
                  textShadow: "2px 2px 8px rgba(0, 0, 0, 0.8)",
                }}
              >
                ของขวัญจากพี่เตา
              </div>
            </div>
          )}
        </>
      )}
    </main>
  );
}
