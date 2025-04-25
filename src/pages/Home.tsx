import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import '../sass/main.scss';
import { Nav } from '../components/Nav';
import { gsap } from "gsap";
import "../sass/main.scss";
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Profile } from './Profile';
import { Contact } from './Contact';
import { Articles } from './Articles';
import home_1 from "../assets/images/landing/Home_Richa-01.png";
import home_2 from "../assets/images/landing/Home_Richa-02.png";
import home_3 from "../assets/images/landing/Home_Richa-03.png";
import home_4 from "../assets/images/landing/Home_Richa-04.png";
import home_5 from "../assets/images/landing/Home_Richa-05.png";
import home_6 from "../assets/images/landing/Home_Richa-06.png";
import home_7 from "../assets/images/landing/Home_Richa-07.png";
import home_8 from "../assets/images/landing/Home_Richa-08.png";
import home_9 from "../assets/images/landing/Home_Richa-09.png";
import home_10 from "../assets/images/landing/Home_Richa-10.png";
import home_11 from "../assets/images/landing/Home_Richa-11.png";
import home_12 from "../assets/images/landing/Home_Richa-12.png";
import home_13 from "../assets/images/landing/Home_Richa-13.png";
import home_14 from "../assets/images/landing/Home_Richa-14.png";
import home_15 from "../assets/images/landing/Home_Richa-15.png";
import home_16 from "../assets/images/landing/Home_Richa-16.png";
import home_17 from "../assets/images/landing/Home_Richa-17.png";
import { ImageWithBorder } from '../components/Image';
import { motion } from 'framer-motion';


const images = [
    home_1, home_2, home_3, home_4, home_5, home_6, home_7, home_8, home_9,
    home_10, home_11, home_12, home_13, home_14, home_15, home_16, home_17
];


export const Home = (): JSX.Element => {

    const gridRef = useRef<HTMLDivElement>(null);
    const [activeRow, setActiveRow] = useState(0);
    const cursorPos = useRef({ x: 0, y: 0 });
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
      setIsVisible(true);
      return () => setIsVisible(false);
    }, []);
    
    // 1. Scroll-based row activation (trail effect)
    const activateRow = useCallback((rowIndex: number) => {
      const grid = gridRef.current;
      if (!grid) return;
  
      const allImages = Array.from(grid.querySelectorAll<HTMLElement>('.image-wrapper'));
      const columns = 5;
      const rowImages = allImages.filter((_, i) => Math.floor(i / columns) === rowIndex);
  
      rowImages.forEach((img, i) => {
        gsap.killTweensOf(img);
        gsap.to(img, {
          opacity: 0.8,
          scale: 1.05,
          duration: 0.2,
          delay: i * 0.1,
          onComplete: () => {
            gsap.to(img, {
              opacity: 0,
              scale: 0.9,
              duration: 0.3,
              delay: 0.3
            });
          }
        });
      });
    }, []);
  
    // 2. Cursor hover effects
    const handleCursorMove = useCallback((e: MouseEvent) => {
      cursorPos.current = { x: e.clientX, y: e.clientY };
      const imgs = gridRef.current?.querySelectorAll<HTMLElement>('.image-wrapper');
      if (!imgs) return;
  
      imgs.forEach((img) => {
        const rect = img.getBoundingClientRect();
        const dx = cursorPos.current.x - rect.left - rect.width/2;
        const dy = cursorPos.current.y - rect.top - rect.height/2;
        const distance = Math.sqrt(dx * dx + dy * dy);
  
        // Only activate if not already showing from scroll
        if (distance < 100 && img.style.opacity !== '0.8') {
          gsap.killTweensOf(img);
          gsap.to(img, {
            opacity: 0.6,
            scale: 1.1,
            duration: 0.2,
            onComplete: () => {
              gsap.to(img, {
                opacity: 0,
                scale: 0.9,
                duration: 0.4,
                delay: 0.2
              });
            }
          });
        }
      });
    }, []);
  
    useEffect(() => {
      // Scroll handler
      const handleScroll = () => {
        const scrollY = window.scrollY;
        const rowHeight = 150;
        setActiveRow(Math.floor(scrollY / rowHeight));
      };
  
      // Event listeners
      window.addEventListener('scroll', handleScroll);
      window.addEventListener('mousemove', handleCursorMove);
  
      return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('mousemove', handleCursorMove);
      };
    }, [handleCursorMove]);
  
    useEffect(() => {
      activateRow(activeRow);
    }, [activeRow, activateRow]);

    const renderImages = useMemo(() => {
     return Array.from({ length: 45 }).map((_, i) => (
        <div className="image-wrapper" key={i}>
            <ImageWithBorder img={images[i % images.length]}
            style={{transform: `rotate(${(i % 4) * 5 - 10}deg)`, alignItems: "flex-start"}}
            />
        </div>
      ))
    }, []);
  
    return (
        <BrowserRouter>
            <Nav />
            <Routes>
                    <Route path='/' element={
                      <div className="container">
                          <motion.div className="main-content">
                            <div className="image-grid" ref={gridRef}>
                              {renderImages}
                            </div>
                            <motion.div
                                initial={{ opacity: 0, z: 500}}
                                animate={{ 
                                  opacity: isVisible ? 1 : 0,
                      
                                  z: 200
                                }}
                                transition={{
                                  duration: 0.5,
                                  ease: [0.16, 1, 0.3, 1], // Custom easing curve for smoothness
                                }}
                                  className="intro-container">
                                <motion.h1
                                      initial={{ opacity: 0 }}
                                      animate={{ opacity: 1 }}
                                      transition={{ delay: 0.2 }}                              
                                >RICHA GOYAL SIKRI</motion.h1>
                                <motion.p 
                                      initial={{ opacity: 0 }}
                                      animate={{ opacity: 1 }}
                                      transition={{ delay: 0.2 }}
                                
                                className='intro-container-sub-heading'>
                                  Journalist, Gemologist, Author, Digital Storyteller
                                </motion.p>
                                <motion.p
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                  
                                className='intro-container-sub-heading-sub'>
                                  Specialising in Gemstones, Diamonds, Vintage and Contemporary Jewellery.
                                </motion.p>
                              </motion.div>
                          </motion.div>
                    </div>
                    }
                    />
                <Route path='/profile' element={<Profile />} />
                <Route path='/contact' element={<Contact />} />
                <Route path='/articles' element={<Articles />} />
            </Routes>
        </BrowserRouter>
      
    );
};
