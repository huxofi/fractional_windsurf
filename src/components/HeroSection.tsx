import React, { CSSProperties, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

type Stage = 1 | 2 | 3;

type AvatarNode = {
  id: string;
  top: number;
  left: number;
  delay: number;
};

type Connection = {
  from: string;
  to: string;
  delay: number;
};

const AVATAR_NODES: AvatarNode[] = [
  { id: 'n1', top: 18, left: 72, delay: 0.1 },
  { id: 'n2', top: 12, left: 32, delay: 0.25 },
  { id: 'n3', top: 36, left: 15, delay: 0.4 },
  { id: 'n4', top: 56, left: 25, delay: 0.55 },
  { id: 'n5', top: 70, left: 62, delay: 0.7 },
  { id: 'n6', top: 42, left: 82, delay: 0.9 },
];

const CONNECTIONS: Connection[] = [
  { from: 'n1', to: 'n2', delay: 0 },
  { from: 'n2', to: 'n3', delay: 0.1 },
  { from: 'n3', to: 'n4', delay: 0.2 },
  { from: 'n4', to: 'n5', delay: 0.35 },
  { from: 'n5', to: 'n6', delay: 0.45 },
  { from: 'n6', to: 'n1', delay: 0.55 },
  { from: 'n2', to: 'n5', delay: 0.65 },
];

const STAGE_DURATIONS = [3600, 2600, 5200];
const VILLA_PLACEHOLDER =
  'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80';

const HeroSection: React.FC = () => {
  const [stage, setStage] = useState<Stage>(1);

  useEffect(() => {
    if (!document.getElementById('forzune-fonts')) {
      const link = document.createElement('link');
      link.id = 'forzune-fonts';
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&family=Playfair+Display:wght@500;600&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  useEffect(() => {
    let durationIndex = 0;
    let timer: number;

    const loopStages = () => {
      timer = window.setTimeout(() => {
        setStage((prev) => ((prev % 3) + 1) as Stage);
        durationIndex = (durationIndex + 1) % STAGE_DURATIONS.length;
        loopStages();
      }, STAGE_DURATIONS[durationIndex]);
    };

    loopStages();
    return () => window.clearTimeout(timer);
  }, []);

  const nodesLookup = useMemo(() => {
    const lookup: Record<string, AvatarNode> = {};
    AVATAR_NODES.forEach((node) => {
      lookup[node.id] = node;
    });
    return lookup;
  }, []);

  const renderConnections = () => (
    <motion.svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    >
      {CONNECTIONS.map((connection, index) => {
        const from = nodesLookup[connection.from];
        const to = nodesLookup[connection.to];

        if (!from || !to) return null;

        return (
          <motion.line
            key={`${connection.from}-${connection.to}`}
            x1={from.left}
            y1={from.top}
            x2={to.left}
            y2={to.top}
            stroke="rgba(244, 114, 182, 0.35)"
            strokeWidth={0.35}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: stage >= 1 ? 1 : 0,
              opacity: stage >= 1 ? 1 : 0,
            }}
            transition={{
              duration: 1.4,
              delay: 0.2 + connection.delay,
              ease: 'easeInOut',
            }}
          />
        );
      })}
    </motion.svg>
  );

  const heroContainerStyles: CSSProperties = {
    backgroundColor: '#F9F5F1',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    padding: '2rem clamp(1.5rem, 5vw, 5rem) 3.5rem',
    color: '#1a1a1a',
    fontFamily: "'Outfit', 'Inter', sans-serif",
  };

  const navStyles: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1.5rem',
    padding: '0.85rem 1.5rem',
    borderRadius: '999px',
    border: '1px solid rgba(26, 26, 26, 0.08)',
    background: 'rgba(255, 255, 255, 0.35)',
    boxShadow: '0 20px 45px rgba(26, 26, 26, 0.08)',
    backdropFilter: 'blur(18px)',
  };

  const navLinksStyles: CSSProperties = {
    display: 'flex',
    gap: '1.25rem',
    justifyContent: 'center',
    flex: 1,
    fontSize: '0.95rem',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  };

  const joinButtonStyles: CSSProperties = {
    borderRadius: '999px',
    padding: '0.65rem 1.5rem',
    border: '1px solid #1a1a1a',
    backgroundColor: '#ffffff',
    color: '#1a1a1a',
    fontWeight: 500,
    transition: 'all 220ms ease',
  };

  const heroGridStyles: CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '3rem',
    marginTop: '4rem',
    alignItems: 'center',
  };

  const animationPanelStyles: CSSProperties = {
    position: 'relative',
    width: '100%',
    minHeight: '480px',
    borderRadius: '32px',
    border: '1px solid rgba(255, 255, 255, 0.45)',
    background: 'linear-gradient(135deg, rgba(255,255,255,0.65), rgba(255,255,255,0.15))',
    overflow: 'hidden',
    padding: '1.5rem',
    boxShadow: '0 40px 80px rgba(0,0,0,0.08)',
  };

  const centerNode = { top: 45, left: 48 };

  return (
    <section style={heroContainerStyles}>
      <nav style={navStyles}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', letterSpacing: '0.12em' }}>
          FORZUNE.
        </div>
        <div style={navLinksStyles}>
          {['Concept', 'Residences', 'Advisors', 'Stories'].map((link) => (
            <a key={link} href="#" style={{ color: 'rgba(26, 26, 26, 0.75)', textDecoration: 'none' }}>
              {link}
            </a>
          ))}
        </div>
        <button
          type="button"
          style={joinButtonStyles}
          onMouseEnter={(event) => {
            const target = event.currentTarget;
            target.style.backgroundColor = '#F472B6';
            target.style.color = '#fff';
            target.style.borderColor = '#F472B6';
          }}
          onMouseLeave={(event) => {
            const target = event.currentTarget;
            target.style.backgroundColor = '#ffffff';
            target.style.color = '#1a1a1a';
            target.style.borderColor = '#1a1a1a';
          }}
        >
          Join Waitlist
        </button>
      </nav>

      <div style={heroGridStyles}>
        <div style={{ paddingRight: '1rem' }}>
          <p
            style={{
              fontSize: '0.95rem',
              letterSpacing: '0.5em',
              textTransform: 'uppercase',
              marginBottom: '1.5rem',
              color: 'rgba(26, 26, 26, 0.65)',
            }}
          >
            Fractional Escapes
          </p>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2.5rem, 4.5vw, 4.8rem)',
              lineHeight: 1.1,
              marginBottom: '1.5rem',
            }}
          >
            Own the places you travel to.
          </h1>
          <p
            style={{
              fontSize: '1.1rem',
              color: 'rgba(26, 26, 26, 0.75)',
              lineHeight: 1.65,
              marginBottom: '2.5rem',
            }}
          >
            Forzune curates invite-only real estate syndicates so you can co-own signature homes across the globe. Stay as long as you like, then
            let the home earn for you.
          </p>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              style={{
                border: 'none',
                borderRadius: '999px',
                padding: '0.95rem 2.2rem',
                background: 'linear-gradient(120deg, #F472B6, #E879F9)',
                color: '#fff',
                fontWeight: 600,
                letterSpacing: '0.05em',
                boxShadow: '0 25px 45px rgba(244, 114, 182, 0.35)',
              }}
            >
              Start your portfolio
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: 'rgba(244, 114, 182, 0.15)',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <Sparkles size={18} color="#F472B6" />
              </div>
              <div>
                <p style={{ margin: 0, fontWeight: 600 }}>Trusted by 1,200+ co-owners</p>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'rgba(26, 26, 26, 0.6)' }}>
                  Boutique deals across 9 countries
                </p>
              </div>
            </div>
          </div>
        </div>

        <div style={animationPanelStyles}>
          <div
            style={{
              position: 'absolute',
              width: '60%',
              height: '60%',
              background: 'radial-gradient(circle, rgba(232, 121, 249, 0.18), transparent 60%)',
              top: '-10%',
              left: '-15%',
              filter: 'blur(20px)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              width: '50%',
              height: '50%',
              background: 'radial-gradient(circle, rgba(244, 114, 182, 0.18), transparent 65%)',
              bottom: '-20%',
              right: '-10%',
              filter: 'blur(30px)',
            }}
          />

          {renderConnections()}

          {AVATAR_NODES.map((node) => (
            <motion.div
              key={node.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: stage >= 1 ? 1 : 0,
                opacity: stage >= 1 ? 0.95 : 0,
                y: stage === 3 ? -2 : 0,
              }}
              transition={{
                type: 'spring',
                bounce: 0.4,
                duration: 1.2,
                delay: node.delay,
                repeat: stage === 3 ? Infinity : 0,
                repeatType: 'mirror',
                repeatDelay: 4,
              }}
              style={{
                position: 'absolute',
                top: `${node.top}%`,
                left: `${node.left}%`,
                width: 48,
                height: 48,
                borderRadius: '999px',
                background: 'rgba(255, 255, 255, 0.6)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.8)',
                boxShadow: '0 12px 30px rgba(15, 23, 42, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#1a1a1a',
                fontWeight: 600,
              }}
            >
              ✦
            </motion.div>
          ))}

          <AnimatePresence>
            {stage >= 2 && (
              <motion.div
                key="villa-card"
                initial={{ opacity: 0, scale: 0.7, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 50 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  top: '28%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '62%',
                  borderRadius: '28px',
                  padding: '1rem',
                  background: 'rgba(255, 255, 255, 0.75)',
                  border: '1px solid rgba(255, 255, 255, 0.8)',
                  boxShadow: '0 35px 65px rgba(15, 23, 42, 0.18)',
                  backdropFilter: 'blur(18px)',
                }}
              >
                <div
                  style={{
                    borderRadius: '22px',
                    overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.8)',
                  }}
                >
                  <img
                    src={VILLA_PLACEHOLDER}
                    alt="Luxury villa"
                    style={{ width: '100%', height: '220px', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ marginTop: '1.25rem' }}>
                  <p style={{ margin: 0, fontSize: '0.9rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                    Amalfi Riviera
                  </p>
                  <p style={{ margin: '0.35rem 0 0', fontSize: '1.1rem', fontWeight: 600 }}>Villa Sirena — $4.2M Syndicate</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {stage === 3 && (
              <motion.div
                key="wealth-flow"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                style={{ position: 'absolute', inset: 0 }}
              >
                {AVATAR_NODES.map((node, index) => (
                  <motion.span
                    key={`particle-${node.id}`}
                    style={{
                      position: 'absolute',
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: 'radial-gradient(circle, #F472B6 0%, #E879F9 70%)',
                      boxShadow: '0 0 12px rgba(248, 113, 113, 0.65)',
                    }}
                    initial={{
                      top: `${centerNode.top}%`,
                      left: `${centerNode.left}%`,
                      opacity: 0,
                    }}
                    animate={{
                      top: [`${centerNode.top}%`, `${node.top}%`, `${centerNode.top}%`],
                      left: [`${centerNode.left}%`, `${node.left}%`, `${centerNode.left}%`],
                      opacity: [0, 1, 0],
                      scale: [0.7, 1, 0.5],
                    }}
                    transition={{
                      duration: 3.2 + index * 0.25,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
