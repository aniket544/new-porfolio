import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const paragraph =
  "I'm Anii, a Creative Developer with around a year of experience in frontend development. I enjoy exploring ideas, experimenting with design and building interactive digital experiences. Always curious about what's possible and always looking for ways to create something better.";

const MotionDiv = motion.create('div');
const MotionSection = motion.create('section');
const MotionH2 = motion.create('h2');
const MotionP = motion.create('p');

const motionElements = {
  div: MotionDiv,
  section: MotionSection,
  h2: MotionH2,
  p: MotionP,
};

const FadeIn = ({
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className = '',
  style,
  as = 'div',
  children,
}) => {
  const MotionTag = motionElements[as] || MotionDiv;

  return (
    <MotionTag
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '50px', amount: 0 }}
      variants={{
        hidden: { opacity: 0, x, y },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: {
            delay,
            duration,
            ease: [0.25, 0.1, 0.25, 1],
          },
        },
      }}
    >
      {children}
    </MotionTag>
  );
};

const RevealCharacter = ({ character, index, totalChars, progress }) => {
  const charProgress = index / totalChars;
  const start = Math.max(0, charProgress - 0.1);
  const end = Math.min(1, charProgress + 0.05);
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="invisible">{character === ' ' ? '\u00A0' : character}</span>
      <motion.span
        className="absolute inset-0"
        style={{ opacity }}
      >
        {character === ' ' ? '\u00A0' : character}
      </motion.span>
    </span>
  );
};

const RevealParagraph = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });
  const words = paragraph.split(' ');
  const wordOffsets = words.map(
    (_, wordIndex) => words.slice(0, wordIndex).join(' ').length + wordIndex,
  );

  return (
    <p
      ref={containerRef}
      className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
      style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
    >
      {words.map((word, wordIndex) => {
        return (
          <span key={`${word}-${wordIndex}`}>
            <span className="inline-block whitespace-nowrap">
              {word.split('').map((character, index) => (
                <RevealCharacter
                  key={`${wordIndex}-${index}`}
                  character={character}
                  index={wordOffsets[wordIndex] + index}
                  totalChars={paragraph.length}
                  progress={scrollYProgress}
                />
              ))}
            </span>
            {wordIndex < words.length - 1 ? ' ' : null}
          </span>
        );
      })}
    </p>
  );
};

const About = () => {
  const moonIcon =
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png';
  const objectIcon =
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png';
  const legoIcon =
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png';
  const groupIcon =
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png';

  return (
    <section
      id="about"
      className="relative mt-7 min-h-screen bg-[#0C0C0C] px-5 py-20 flex flex-col items-center justify-center sm:px-8 lg:mt-25 md:px-10"
    >
      <motion.img
        src={moonIcon}
        alt=""
        aria-hidden="true"
        className="absolute z-0 top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px] h-auto"
        initial={{ opacity: 0, x: -80, y: 0 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, margin: '50px', amount: 0 }}
        transition={{ delay: 0.1, duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
      />
      <motion.img
        src={objectIcon}
        alt=""
        aria-hidden="true"
        className="absolute z-0 bottom-[8%] left-[3%] hidden h-auto w-[100px] sm:left-[6%] sm:block sm:w-[140px] md:left-[10%] md:w-[180px]"
        initial={{ opacity: 0, x: -80, y: 0 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, margin: '50px', amount: 0 }}
        transition={{ delay: 0.25, duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
      />
      <motion.img
        src={legoIcon}
        alt=""
        aria-hidden="true"
        className="absolute z-0 top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px] h-auto"
        initial={{ opacity: 0, x: 80, y: 0 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, margin: '50px', amount: 0 }}
        transition={{ delay: 0.15, duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
      />
      <motion.img
        src={groupIcon}
        alt=""
        aria-hidden="true"
        className="absolute z-0 bottom-[8%] right-[3%] hidden h-auto w-[130px] sm:right-[6%] sm:block sm:w-[170px] md:right-[10%] md:w-[220px]"
        initial={{ opacity: 0, x: 80, y: 0 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, margin: '50px', amount: 0 }}
        transition={{ delay: 0.3, duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
      />

      <div className="relative z-10 translate-y-5 max-w-4xl mx-auto flex flex-col items-center gap-16 sm:gap-20 md:gap-24 text-center">
        <FadeIn
          delay={0}
          y={40}
          className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16"
        >
          <h2
            className="hero-heading mt-[30px] font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </h2>
          <RevealParagraph />
        </FadeIn>

        <FadeIn delay={0.3} y={20}>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 rounded-full text-white font-medium uppercase tracking-widest text-xs sm:text-sm md:text-base hover:opacity-90 active:opacity-75 transition-opacity duration-200"
            style={{
              background:
                'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
              boxShadow:
                '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
              outline: '2px solid #E3E3E3',
              outlineOffset: '-3px',
            }}
          >
            Contact Me
          </a>
        </FadeIn>
      </div>
    </section>
  );
};

export default About;