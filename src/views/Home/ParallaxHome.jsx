import React, { useState, useEffect } from "react";
import { render } from "react-dom";
import { Parallax } from "react-parallax";
import { BookOpen, Camera, Users } from "lucide-react";
import InforCard from "./InfoCard.jsx";
import { Calendar, ChevronRight, Eye, Heart, MapPin, MessageCircle } from "lucide-react"
import img1 from "@assets/AncientSanskritStoneInsc.webp"
import img2 from "@assets/tamilCopperPlate.avif"
import img3 from "@assets/mediaPersianInscription.webp"
import { NavLink } from "react-router-dom";
import cdacRoundLogo from "@assets/cdacroundlogo.png";
import RecentActivity from "./RecentActivity";
import { Upload } from "lucide-react"
import FeaturedInscriptionsCarousel from "./FeaturedInscriptionsCarousel.tsx";
const styles = {
    fontFamily: "sans-serif",
    textAlign: "center",

};
const insideStyles = {
    background: "transparent",
    // padding: 20,
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%,-50%)"
};
const image1 =
    "../../assets/banner.png";
const image2 =
    "src/assets/banner2.jpg";
const image3 =
    "https://brightcove04pmdo-a.akamaihd.net/5104226627001/5104226627001_5297440765001_5280261645001-vs.jpg?pubId=5104226627001&videoId=5280261645001";
const image4 =
    "https://images.fineartamerica.com/images/artworkimages/mediumlarge/1/empire-state-building-black-and-white-square-format-john-farnan.jpg";


const ParallaxHome = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const featuredInscriptions = [
        {
            id: 1,
            title: "Ancient Sanskrit Stone Tablet",
            // location: "Hampi, Karnataka",
            // period: "14th Century",
            image: img1,
            description: "Detailed Vijayanagara empire inscription with royal decrees",
            link: "/feed/68c7a90e62ee5a8274fceaac",
            // likes: 234,
            // views: 1542,
            // comments: 45
        },
        {
            id: 2,
            title: "Tamil Copper Plate Inscription",
            // location: "Thanjavur, Tamil Nadu",
            // period: "11th Century",
            image: img2,
            description: "Chola dynasty land grant inscription with detailed genealogy",
            link: "/feed/68c7a9a162ee5a8274fceab0",
            // likes: 189,
            // views: 987,
            // comments: 32
        },
        {
            id: 3,
            title: "Medieval Persian Script",
            // location: "Delhi",
            // period: "13th Century",
            image: img3,
            description: "Sultanate period architectural inscription from Qutub complex",
            link: "/feed/68c7a95062ee5a8274fceaae"
            // likes: 156,
            // views: 743,
            // comments: 28
        }
    ];

    const cardContents = [{
        title: "Discover & Upload",
        description: "Find ancient inscriptions in the field and upload high-quality images with location details and initial observations.",
        icon: <Camera className="w-10 h-10 text-primary" />
    },
    {
        title: "Transcribe & Translate",
        description: "Work together to decipher scripts, provide transcriptions, and offer translations in multiple languages.",
        icon: <BookOpen className="w-10 h-10 text-primary" />
    },
    {
        title: "Share Knowledge",
        description: "Engage with experts and enthusiasts, share insights, and build collective understanding of our heritage.",
        icon: <Users className="w-10 h-10 text-primary" />
    }
    ];


    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % featuredInscriptions.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);
    return (
        <div style={styles} >
            <Parallax blur={5} bgImage={image1} strength={300} bgImageStyle={{ filter: "brightness(30%)" }}    >
                <div style={{ height: 500 }}>
                    <div style={insideStyles}>
                        <div className="w-full h-full" style={{ minHeight: "inherit", display: "flex", justifyContent: "center", alignItems: "center" }}>
                            <div className="text-center mb-12">
                                <img src={cdacRoundLogo} alt="logo" loading="lazy" height={100} width={100} className="mx-auto mb-4" />
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-primary-text">
                                    Decode Ancient Wisdom Together
                                </h2>
                                <p className="text-xl text-primary-text/60 max-w-3xl mx-auto mb-8">
                                    Join the C-DAC's collaborative platform for archaeological inscriptions.
                                    Discover, transcribe, translate, and preserve humanity's written heritage.
                                </p>

                                {/* Search Bar */}
                                {/* <div className="max-w-2xl mx-auto mb-8">
                                        <div className="relative">
                                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                                        <input
                                            type="text"
                                            placeholder="Search inscriptions, locations, or time periods..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="w-full bg-slate-800/50 border border-slate-600 rounded-xl py-4 pl-12 pr-4 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 backdrop-blur-sm"
                                        />
                                        </div>
                                    </div> */}

                                {/* CTA Buttons */}
                                <div className="flex flex-col sm:flex-row gap-4 justify-center text-primary-text">
                                    <NavLink to="/upload" className="bg-primary px-8 py-4 rounded-xl font-semibold text-lg transition-all transform hover:scale-105 shadow-lg">
                                        <Upload className="inline mr-2 w-5 h-5" />
                                        Upload Inscription
                                    </NavLink>
                                    <NavLink to="/feed" className="bg-slate-800/50 border border-slate-600 hover:bg-slate-700/50 px-8 py-4 rounded-xl font-semibold text-lg transition-all backdrop-blur-sm">
                                        Explore Collection
                                    </NavLink>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Parallax>
            <FeaturedInscriptionsCarousel />
            <Parallax bgImage={image2} blur={{ min: -1, max: 3 }} bgImageStyle={{ filter: "brightness(30%)" }}>
                <div style={{ height: 500 }}>
                    <div style={insideStyles}>
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="text-center mb-16">
                                <h3 className="text-3xl font-bold mb-4 text-secondary-dark">How Our Platform Works</h3>
                                <p className="text-secondary-dark text-lg">Collaborative archaeology made simple</p>
                            </div>

                            <div className="grid md:grid-cols-3 gap-8">
                                {/* <div className="text-center group ">
                        <div className="w-20 h-20 
                broder border-slate-700
                rounded-2xl mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Camera className="w-10 h-10 text-primary" />
                        </div>
                        <h4 className="text-xl font-semibold mb-3 text-secondary-dark">Discover & Upload</h4>
                        <p className="text-secondary-dark leading-relaxed">
                            Find ancient inscriptions in the field and upload high-quality images with location details and initial observations.
                        </p>
                    </div> */}

                                {cardContents.map((content, index) => (
                                    <InfoCard key={index} content={content} />
                                ))}
                                {/* <div className="text-center group">
                        <div className="w-20 h-20 
                
                rounded-2xl mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <BookOpen className="w-10 h-10 text-primary" />
                        </div>
                        <h4 className="text-xl font-semibold mb-3 text-secondary-dark">Transcribe & Translate</h4>
                        <p className="text-secondary-dark leading-relaxed">
                            Work together to decipher scripts, provide transcriptions, and offer translations in multiple languages.
                        </p>
                    </div>

                    <div className="text-center group">
                        <div className="w-20 h-20 
                
                rounded-2xl mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Users className="w-10 h-10 text-primary" />
                        </div>
                        <h4 className="text-xl font-semibold mb-3 text-secondary-dark">Share Knowledge</h4>
                        <p className="text-secondary-dark leading-relaxed">
                            Engage with experts and enthusiasts, share insights, and build collective understanding of our heritage.
                        </p>
                    </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            </Parallax>
            <RecentActivity />
            <Parallax bgImage={image2} strength={-100}>
                <div style={{ height: 500 }}>
                    <div style={insideStyles}>Reverse direction</div>
                </div>
            </Parallax>
            <h1>| | |</h1>
            <Parallax
                bgImage={image4}
                strength={200}
                renderLayer={percentage => (
                    <div>
                        <div
                            style={{
                                position: "absolute",
                                background: `rgba(255, 125, 0, ${percentage * 1})`,
                                left: "50%",
                                top: "50%",
                                borderRadius: "50%",
                                transform: "translate(-50%,-50%)",
                                width: percentage * 500,
                                height: percentage * 500
                            }}
                        />
                    </div>
                )}
            >
                <div style={{ height: 500 }}>
                    <div style={insideStyles}>renderProp</div>
                </div>
            </Parallax>
            <div style={{ height: 500 }} />
            <h2>{"\u2728"}</h2>
        </div>
    )
};

export default ParallaxHome;