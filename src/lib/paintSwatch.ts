import type { CarModel } from '@/types/car';

export interface PaintStripe {
  primary: string;
  secondary?: string;
}

export interface PaintSwatch {
  gradient: string;
  swatchDot: string;
  rimColor: string;
  isRedline: boolean;
  isSpectraflame: boolean;
  pattern: 'carbon' | 'metallic';
  stripe?: PaintStripe;
  finishTag: string;
  lightText: boolean;
}

function resolveRimColor(wheelType: string): string {
  const w = wheelType.toLowerCase();
  if (w.includes('gold')) return '#fbbf24';
  if (w.includes('bronze')) return '#d97706';
  if (w.includes('red')) return '#f43f5e';
  if (w.includes('white')) return '#f8fafc';
  if (w.includes('black')) return '#475569';
  return '#e2e8f0';
}

export function resolvePaintSwatch(car: CarModel): PaintSwatch {
  const c = car.color.toLowerCase();
  const isChase = car.caseLetter.toLowerCase().includes('chase');
  const isSpectraflame = c.includes('spectraflame');
  const isRedline = car.series === 'RLC';
  const rimColor = resolveRimColor(car.wheelType);

  let gradient = 'linear-gradient(135deg, #1e293b 0%, #334155 50%, #090d16 100%)';
  let swatchDot = car.accentColor;
  let pattern: PaintSwatch['pattern'] = 'metallic';
  let stripe: PaintStripe | undefined;
  let finishTag = isSpectraflame ? 'SPECTRAFLAME' : 'METALLIC';

  // Carbon / Stealth / Chase Black finishes
  if (
    c.includes('carbon') ||
    c.includes('stealth') ||
    c.includes('shadowchrome') ||
    c.includes('nero daytona') ||
    c.includes('matte black') ||
    c.includes('gloss black') ||
    c.includes('satin black') ||
    (isChase && c.includes('black'))
  ) {
    pattern = 'carbon';
    gradient =
      'linear-gradient(135deg, #090d16 0%, #1e293b 48%, #020617 100%)';
    swatchDot = '#0f172a';
    if (c.includes('gold')) {
      stripe = { primary: '#f59e0b', secondary: '#fde68a' };
    }
    finishTag = isChase ? 'CARBON CHASE' : 'CARBON FINISH';
  }
  // Gulf Racing Blue / Orange
  else if (c.includes('gulf')) {
    gradient =
      'linear-gradient(135deg, #0369a1 0%, #38bdf8 48%, #0c4a6e 100%)';
    swatchDot = '#38bdf8';
    stripe = { primary: '#f97316', secondary: '#ffffff' };
    finishTag = 'GULF LIVERY';
  }
  // Purple / Violet / Chameleon
  else if (c.includes('purple') || c.includes('chameleon') || c.includes('violet')) {
    gradient = c.includes('chameleon')
      ? 'linear-gradient(135deg, #3b0764 0%, #7c3aed 42%, #0f766e 88%, #1e1b4b 100%)'
      : 'linear-gradient(135deg, #2e1065 0%, #7c3aed 50%, #4c1d95 100%)';
    swatchDot = '#7c3aed';
    finishTag = c.includes('chameleon') ? 'CHAMELEON' : 'SPECTRAFLAME';
  }
  // Pink (Bubblegum / Party Pink / Roxy)
  else if (c.includes('pink')) {
    gradient =
      'linear-gradient(135deg, #831843 0%, #ec4899 50%, #9d174d 100%)';
    swatchDot = '#ec4899';
    finishTag = isChase ? 'PINK CHASE 0/5' : isSpectraflame ? 'SPECTRAFLAME' : 'PREMIUM DECO';
  }
  // Racing Red / Rosso / Crimson / Candy / Burgundy
  else if (
    c.includes('rosso') ||
    c.includes('crimson') ||
    c.includes('candy red') ||
    c.includes('burgundy') ||
    c.includes('wine') ||
    c.includes('red') && !c.includes('white / red') && !c.includes('ice grey') && !c.includes('slate grey')
  ) {
    if (c.includes('burgundy') || c.includes('wine')) {
      gradient =
        'linear-gradient(135deg, #4c0519 0%, #9f1239 50%, #3b0712 100%)';
      swatchDot = '#9f1239';
    } else {
      gradient =
        'linear-gradient(135deg, #7f1d1d 0%, #dc2626 48%, #450a0a 100%)';
      swatchDot = '#dc2626';
    }
    if (c.includes('giallo')) {
      stripe = { primary: '#facc15', secondary: '#ffffff' };
      finishTag = 'LE MANS LIVERY';
    }
  }
  // Orange (Renown / Papaya / Burnt)
  else if (c.includes('orange')) {
    gradient =
      'linear-gradient(135deg, #7c2d12 0%, #f97316 48%, #9a3412 100%)';
    swatchDot = '#ea580c';
    if (c.includes('green')) {
      stripe = { primary: '#16a34a', secondary: '#f8fafc' };
      finishTag = 'RENOWN LIVERY';
    }
  }
  // Green (BRG / Isle of Man / Jade / Olive / Lime / Lizard / Slime)
  else if (
    c.includes('green') ||
    c.includes('jade') ||
    c.includes('olive') ||
    c.includes('lime') ||
    c.includes('lizard') ||
    c.includes('slime') ||
    c.includes('emerald')
  ) {
    if (c.includes('lime') || c.includes('lizard') || c.includes('slime')) {
      gradient =
        'linear-gradient(135deg, #1a2e05 0%, #65a30d 50%, #14532d 100%)';
      swatchDot = '#65a30d';
      finishTag = c.includes('dinosaur') ? 'REXY LIVERY' : isSpectraflame ? 'SPECTRAFLAME' : 'METALLIC';
    } else if (c.includes('olive')) {
      gradient =
        'linear-gradient(135deg, #1f2907 0%, #4d7c0f 52%, #1a2e05 100%)';
      swatchDot = '#4d7c0f';
    } else if (c.includes('jade')) {
      gradient =
        'linear-gradient(135deg, #064e3b 0%, #0d9488 46%, #1e293b 100%)';
      swatchDot = '#047857';
    } else {
      gradient =
        'linear-gradient(135deg, #052e16 0%, #15803d 50%, #064e3b 100%)';
      swatchDot = '#15803d';
    }
  }
  // Yellow / Gold / Spoon
  else if (c.includes('yellow') || c.includes('gold') && !c.includes('white') && !c.includes('silver')) {
    if (c.includes('spoon') || (c.includes('yellow') && c.includes('blue'))) {
      gradient =
        'linear-gradient(135deg, #a16207 0%, #eab308 50%, #854d0e 100%)';
      stripe = { primary: '#1d4ed8', secondary: '#ffffff' };
      swatchDot = '#eab308';
      finishTag = 'SPOON TRIBUTE';
    } else if (c.includes('gold')) {
      gradient =
        'linear-gradient(135deg, #713f12 0%, #d97706 46%, #451a03 100%)';
      swatchDot = '#d97706';
    } else {
      gradient =
        'linear-gradient(135deg, #854d0e 0%, #eab308 50%, #713f12 100%)';
      swatchDot = '#eab308';
    }
  }
  // Blue (Bayside / Boost / Electric / Sapphire / Cobalt / Aqua / Turquoise)
  else if (c.includes('blue') || c.includes('aqua') || c.includes('turquoise')) {
    if (c.includes('aqua') || c.includes('turquoise')) {
      gradient =
        'linear-gradient(135deg, #164e63 0%, #0891b2 50%, #0f172a 100%)';
      swatchDot = '#0891b2';
    } else if (c.includes('sapphire') || c.includes('cobalt')) {
      gradient =
        'linear-gradient(135deg, #172554 0%, #1d4ed8 50%, #0f172a 100%)';
      swatchDot = '#1d4ed8';
    } else {
      gradient =
        'linear-gradient(135deg, #0c4a6e 0%, #0284c7 50%, #0f172a 100%)';
      swatchDot = '#0284c7';
    }
    if (c.includes('white')) {
      stripe = { primary: '#f8fafc', secondary: '#38bdf8' };
    } else if (c.includes('gold')) {
      stripe = { primary: '#f59e0b', secondary: '#fde68a' };
    }
  }
  // Martini / Pearl White / Championship White
  else if (c.includes('white')) {
    gradient =
      'linear-gradient(135deg, #334155 0%, #64748b 45%, #1e293b 100%)';
    swatchDot = '#f8fafc';
    if (c.includes('martini')) {
      stripe = { primary: '#dc2626', secondary: '#2563eb' };
      finishTag = 'MARTINI DECO';
    } else if (c.includes('gold')) {
      stripe = { primary: '#eab308', secondary: '#f8fafc' };
    }
  }
  // Silver / Chrome / Ice Grey / Gunmetal / Slate Grey
  else if (c.includes('silver') || c.includes('chrome') || c.includes('grey')) {
    gradient =
      'linear-gradient(135deg, #1e293b 0%, #64748b 48%, #0f172a 100%)';
    swatchDot = '#94a3b8';
    if (c.includes('pyro red') || c.includes('red stripes')) {
      stripe = { primary: '#e11d48', secondary: '#f8fafc' };
    } else if (c.includes('nismo')) {
      stripe = { primary: '#dc2626', secondary: '#090d16' };
      finishTag = 'NISMO LIVERY';
    } else {
      finishTag = isSpectraflame ? 'ZAMAC CHROME' : 'METALLIC';
    }
  }

  return {
    gradient,
    swatchDot,
    rimColor,
    isRedline,
    isSpectraflame,
    pattern,
    stripe,
    finishTag,
    lightText: true,
  };
}
