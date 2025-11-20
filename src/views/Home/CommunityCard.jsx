// import React from 'react';
// import styled from 'styled-components';

// const CommunityCard = (props) => {
//     const color = props.content.color;

//     const communityCardContent =
//         (<div className={props.content.color == "purple" ? "go-corner-purple" : props.content.color == "green" ? "go-corner-green" : "go-corner"} href="#">
//             <div className="go-arrow">
//                 {props.content.icon}
//             </div>
//         </div>)
//     return (
//         <StyledWrapper>
//             <div className="card">
//                 <a className={props.content.color == "purple" ? "card1-purple" : props.content.color == "green" ? "card1-green" : "card1"} href="#">
//                     <p>{props.content.title}</p>
//                     <p className="small">{props.content.description}
//                     </p>
//                     {/* <div className={props.content.color == "purple" ? `go-corner-purple` : `go-corner`} href="#">
//                         <div className="go-arrow">
//                             {props.content.icon}
//                         </div>
//                     </div> */}
//                     {communityCardContent}
//                 </a>
//             </div>
//         </StyledWrapper>
//     );
// }

// const StyledWrapper = styled.div`
//   .card p {
//     font-size: 17px;
//     font-weight: 400;
//     line-height: 20px;
//     color: #666;
//   }

//   .card p.small {
//     font-size: 14px;
//   }

//   .go-corner {
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     position: absolute;
//     width: 32px;
//     height: 32px;
//     overflow: hidden;
//     top: 2px;
//     left: 16px;
//     // background-color: #00838d;
//     // border-radius: 0 4px 0 32px;
//     // border-radius: 4px 0 32px 0;
//   }
//   .go-corner-purple {
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     position: absolute;
//     width: 32px;
//     height: 32px;
//     overflow: hidden;
//     top: 0;
//     left: 0;
//     background-color: #C27AFF;
//     border-radius: 0 4px 0 32px;
//     border-radius: 4px 0 32px 0;
//   }
//   .go-corner-green {
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     position: absolute;
//     width: 32px;
//     height: 32px;
//     overflow: hidden;
//     top: 0;
//     left: 0;
//     background-color: #05DF72;
//     border-radius: 0 4px 0 32px;
//     border-radius: 4px 0 32px 0;
//   }

//   .go-arrow {
//     margin-top: -4px;
//     margin-right: -4px;
//     color: white;
//     font-family: courier, sans;
//   }

//   .card1 {
//     display: block;
//     position: relative;
//     max-width: 262px;
//     background-color: #f2f8f9;
//     border-radius: 4px;
//     padding: 32px 24px;
//     margin: 12px;
//     text-decoration: none;
//     z-index: 0;
//     overflow: hidden;
//   }

//   .card1:before {
//     content: "";
//     position: absolute;
//     z-index: -1;
//     top: 0;
//     left: 0;
//     background: #00838d;
//     height: 32px;
//     width: 32px;
//     border-radius: 32px;
//     transform: scale(1);
//     transform-origin: 50% 50%;
//     transition: transform 0.25s ease-out;
//   }
//   .card1-purple {
//     display: block;
//     position: relative;
//     max-width: 262px;
//     background-color: #f2f8f9;
//     border-radius: 4px;
//     padding: 32px 24px;
//     margin: 12px;
//     text-decoration: none;
//     z-index: 0;
//     overflow: hidden;
//   }

//   .card1-purple:before {
//     content: "";
//     position: absolute;
//     z-index: -1;
//     top: -16px;
//     left: -16px;
//     background: #C27AFF;
//     height: 32px;
//     width: 32px;
//     border-radius: 32px;
//     transform: scale(1);
//     transform-origin: 50% 50%;
//     transition: transform 0.25s ease-out;
//   }
//   .card1-green {
//     display: block;
//     position: relative;
//     max-width: 262px;
//     background-color: #f2f8f9;
//     border-radius: 4px;
//     padding: 32px 24px;
//     margin: 12px;
//     text-decoration: none;
//     z-index: 0;
//     overflow: hidden;
//   }

//   .card1-green:before {
//     content: "";
//     position: absolute;
//     z-index: -1;
//     top: -16px;
//     left: -16px;
//     background: #05DF72;
//     height: 32px;
//     width: 32px;
//     border-radius: 32px;
//     transform: scale(1);
//     transform-origin: 50% 50%;
//     transition: transform 0.25s ease-out;
//   }

//   .card1:hover:before {
//     transform: scale(21);
//   }

//   .card1:hover p {
//     transition: all 0.3s ease-out;
//     color: rgba(255, 255, 255, 0.8);
//   }
//  .go-arrow:hover div
//  {
//     color: white;
// }

//   .card1:hover h3 {
//     transition: all 0.3s ease-out;
//     color: #fff;
//   }

//   .card2 {
//     display: block;
//     top: 0px;
//     position: relative;
//     max-width: 262px;
//     background-color: #f2f8f9;
//     border-radius: 4px;
//     padding: 32px 24px;
//     margin: 12px;
//     text-decoration: none;
//     z-index: 0;
//     overflow: hidden;
//     border: 1px solid #f2f8f9;
//   }

//   .card2:hover {
//     transition: all 0.2s ease-out;
//     box-shadow: 0px 4px 8px rgba(38, 38, 38, 0.2);
//     top: -4px;
//     border: 1px solid #ccc;
//     background-color: white;
//   }

//   .card2:before {
//     content: "";
//     position: absolute;
//     z-index: -1;
//     top: -16px;
//     right: -16px;
//     background: #05DF72;
//     height: 32px;
//     width: 32px;
//     border-radius: 32px;
//     transform: scale(2);
//     transform-origin: 50% 50%;
//     transition: transform 0.15s ease-out;
//   }

//   .card2:hover:before {
//     transform: scale(2.15);
//   }

//   .card3 {
//     display: block;
//     top: 0px;
//     position: relative;
//     max-width: 262px;
//     background-color: #f2f8f9;
//     border-radius: 4px;
//     padding: 32px 24px;
//     margin: 12px;
//     text-decoration: none;
//     overflow: hidden;
//     border: 1px solid #f2f8f9;
//   }

//   .card3 .go-corner {
//     opacity: 0.7;
//   }

//   .card3:hover {
//     border: 1px solid #00838d;
//     box-shadow: 0px 0px 999px 999px rgba(255, 255, 255, 0.5);
//     z-index: 500;
//   }

//   .card3:hover p {
//     color: #00838d;
//   }

//   .card3:hover .go-corner {
//     transition: opactiy 0.3s linear;
//     opacity: 1;
//   }

//   .card4 {
//     display: block;
//     top: 0px;
//     position: relative;
//     max-width: 262px;
//     background-color: #fff;
//     border-radius: 4px;
//     padding: 32px 24px;
//     margin: 12px;
//     text-decoration: none;
//     overflow: hidden;
//     border: 1px solid #ccc;
//   }

//   .card4 .go-corner {
//     background-color: red;
//     height: 100%;
//     width: 16px;
//     padding-right: 9px;
//     border-radius: 0;
//     transform: skew(6deg);
//     margin-right: -36px;
//     align-items: start;
//     background-image: linear-gradient(-45deg, #8f479a 1%, #dc2a74 100%);
//   }

//   .card4 .go-arrow {
//     transform: skew(-6deg);
//     margin-left: -2px;
//     margin-top: 9px;
//     opacity: 0;
//   }

//   .card4:hover {
//     border: 1px solid #cd3d73;
//   }

//   .card4 h3 {
//     margin-top: 8px;
//   }

//   .card4:hover .go-corner {
//     margin-right: -12px;
//   }

//   .card4:hover .go-arrow {
//     opacity: 1;
//   }`;

// export default CommunityCard;

import React from 'react';
import styled from 'styled-components';

const CommunityCard = (props) => {
    return (
        <StyledWrapper>
            <div className="card">
                <div className="content">
                    <div className={`text-lg font-semibold heading heading-${props.content.color}`}>
                        {props.content.icon}

                    </div>
                    <p className="heading">{props.content.title}</p>
                    <p className="para">
                        {props.content.description}
                    </p>
                </div>
            </div>
        </StyledWrapper>
    );
}

const StyledWrapper = styled.div`
  .card {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 320px;
    padding: 2px;
    border-radius: 24px;
    overflow: hidden;
    line-height: 1.6;
    transition: all 0.48s cubic-bezier(0.23, 1, 0.32, 1);
    cursor:pointer;
  }

  .content {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
    padding: 34px;
    border-radius: 22px;
    color: #ffffff;
    overflow: hidden;
    background: #ffffff;
    transition: all 0.48s cubic-bezier(0.23, 1, 0.32, 1);
  }

  .content .heading {
    font-weight: 700;
    font-size: 24px;
    line-height: 1.3;
    z-index: 1;
    transition: all 0.48s cubic-bezier(0.23, 1, 0.32, 1);
  }

  .content .para {
    z-index: 1;
    opacity: 0.8;
    font-size: 18px;
    transition: all 0.48s cubic-bezier(0.23, 1, 0.32, 1);
  }

  .card::before {
    content: "";
    position: absolute;
    height: 160%;
    width: 160%;
    border-radius: inherit;
    background: #F08D1A;
    background: linear-gradient(to right, #F08D1A, #F08D1A);
    transform-origin: center;
    animation: moving 4.8s linear infinite paused;
    transition: all 0.88s cubic-bezier(0.23, 1, 0.32, 1);
  }

  .card:hover::before {
    animation-play-state: running;
    z-index: -1;
    width: 20%;
  }

  .card:hover .content .heading,
  .card:hover .content .para {
    color: #000000;
  }

  .card:hover .content .heading-blue {
    color: #0000FF;
  },
  .card:hover .content .heading-purple {
    color: #9d2dff;
  },
  .card:hover .content .heading-green {
    color: #05DF72;
  },

  .card:hover {
    box-shadow: 0rem 6px 13px rgba(10, 60, 255, 0.1),
      0rem 24px 24px rgba(10, 60, 255, 0.09),
      0rem 55px 33px rgba(10, 60, 255, 0.05),
      0rem 97px 39px rgba(10, 60, 255, 0.01), 0rem 152px 43px rgba(10, 60, 255, 0);
    scale: 1.05;
    color: #000000;
  }

  @keyframes moving {
    0% {
      transform: rotate(0);
    }

    100% {
      transform: rotate(360deg);
    }
  }`;

export default CommunityCard;
