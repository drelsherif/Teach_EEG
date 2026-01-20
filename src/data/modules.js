export const MODULES = [
  {
    id: 'basics',
    title: 'EEG Basics',
    badge: 'Foundation',
    description: 'Understanding EEG components, montages, and basic interpretation',
    content: {
      title: 'Introduction to EEG Interpretation',
      text: `Electroencephalography (EEG) records electrical activity of the brain through electrodes placed on the scalp. Understanding proper interpretation requires mastery of several key concepts:

The standard 10-20 system provides consistent electrode placement across patients, with electrodes named based on brain region (Frontal, Temporal, Central, Parietal, Occipital) and hemisphere (odd numbers for left, even for right).

Montages determine how we display the difference in electrical potential between electrode pairs. Each montage type offers unique advantages for detecting different patterns and artifacts.`,
      features: [
        'Standard 10-20 electrode placement system',
        'Longitudinal bipolar montages show anterior-posterior gradients',
        'Referential montages compare each electrode to a common reference',
        'Transverse montages reveal left-right asymmetries',
        'Amplitude reflects voltage differences between electrode pairs',
        'Filter settings affect frequency content and artifact visibility'
      ]
    }
  },
  {
    id: 'eye-blink',
    title: 'Eye Blink Artifact',
    badge: 'Common',
    description: 'Frontal predominant, rhythmic high-amplitude deflections',
    content: {
      title: 'Eye Blink Artifact Recognition',
      text: `Eye blink artifacts are among the most common physiologic artifacts encountered in routine EEG. They result from the corneoretinal potential difference as the eyelid moves across the eye during blinking.`,
      features: [
        'Maximal amplitude in frontal polar electrodes (Fp1, Fp2)',
        'Vertical dipole configuration with polarity reversal',
        'Duration typically 200-400ms per blink',
        'Frequency correlates with alertness (increased with drowsiness)',
        'Characteristic sharply contoured morphology',
        'Bilateral and synchronous in normal blinks'
      ],
      quiz: {
        question: 'What is the typical maximum amplitude location for eye blink artifacts?',
        options: [
          'Occipital electrodes (O1, O2)',
          'Frontal polar electrodes (Fp1, Fp2)',
          'Temporal electrodes (T3, T4)',
          'Central electrodes (C3, C4)'
        ],
        correct: 1
      }
    },
    artifactType: 'eye-blink'
  },
  {
    id: 'lateral-eye',
    title: 'Lateral Eye Movement',
    badge: 'Common',
    description: 'Horizontal eye movements create temporal-frontal gradients',
    content: {
      title: 'Lateral Eye Movement Artifacts',
      text: `Horizontal eye movements generate artifacts due to the corneoretinal dipole moving in the horizontal plane. These are frequently seen during REM sleep or when patients are looking around.`,
      features: [
        'Maximum in lateral frontal channels (F7, F8)',
        'Horizontal dipole with out-of-phase activity F7 vs F8',
        'Sharp waveforms with opposite polarity left/right',
        'More prominent in referential montages',
        'Can mimic temporal sharp waves in bipolar montages',
        'Correlation with documented eye movements on video'
      ],
      quiz: {
        question: 'How can lateral eye movements be distinguished from temporal sharp waves?',
        options: [
          'They have longer duration',
          'They show opposite polarity in F7 vs F8',
          'They only occur during sleep',
          'They are always higher amplitude'
        ],
        correct: 1
      }
    },
    artifactType: 'lateral-eye'
  },
  {
    id: 'muscle',
    title: 'Muscle Artifact',
    badge: 'Common',
    description: 'High-frequency activity from EMG contamination',
    content: {
      title: 'Electromyographic (Muscle) Artifact',
      text: `Muscle artifacts arise from nearby muscle contractions and are a frequent source of EEG contamination. Recognition is critical to avoid misinterpretation as epileptiform activity.`,
      features: [
        'High-frequency content (typically >30 Hz)',
        'Irregular, spiky appearance obscuring background',
        'Variable amplitude based on muscle tension',
        'Common locations: temporalis (temporal), frontalis (frontal)',
        'Reduced by patient relaxation and proper technique',
        'Attenuated by low-pass filtering'
      ],
      quiz: {
        question: 'What frequency range typically characterizes muscle artifact?',
        options: [
          'Below 4 Hz (delta)',
          '8-13 Hz (alpha)',
          'Above 30 Hz',
          '4-8 Hz (theta)'
        ],
        correct: 2
      }
    },
    artifactType: 'muscle'
  },
  {
    id: 'electrode',
    title: 'Electrode Artifact',
    badge: 'Common',
    description: 'Technical issues from poor contact or movement',
    content: {
      title: 'Electrode Artifact Recognition',
      text: `Electrode artifacts result from technical problems with electrode application or integrity. These can create dramatic waveforms that might be mistaken for pathologic findings.`,
      features: [
        'Isolated to single electrode or adjacent pairs',
        'Morphology varies: sharp pops, slow drift, or blocking',
        'Out of phase with physiologic rhythms',
        'May show DC shift or impedance changes',
        'Resolved by electrode adjustment or replacement',
        'No consistent spatial or temporal pattern'
      ],
      quiz: {
        question: 'What is the most reliable way to confirm an electrode artifact?',
        options: [
          'It appears in all electrodes simultaneously',
          'It is isolated to a single electrode or adjacent pairs',
          'It only occurs during sleep',
          'It has a specific frequency'
        ],
        correct: 1
      }
    },
    artifactType: 'electrode'
  },
  {
    id: 'ecg',
    title: 'ECG Artifact',
    badge: 'Uncommon',
    description: 'Cardiac electrical activity appearing in EEG',
    content: {
      title: 'Electrocardiographic Artifact',
      text: `ECG artifacts appear when cardiac electrical activity is picked up by EEG electrodes, most commonly from reference electrodes placed near the heart or from volume conduction.`,
      features: [
        'Rhythmic sharp deflections at heart rate (60-100 bpm)',
        'Characteristic QRS morphology when prominent',
        'Often maximal in ear or neck reference recordings',
        'Regular timing independent of brain activity',
        'Can be confirmed by simultaneous ECG channel',
        'May be more prominent with increased impedance'
      ],
      quiz: {
        question: 'What feature helps distinguish ECG artifact from epileptiform discharges?',
        options: [
          'Higher amplitude',
          'Regular timing at heart rate',
          'Always bilateral',
          'Only in frontal regions'
        ],
        correct: 1
      }
    },
    artifactType: 'ecg'
  },
  {
    id: 'chewing',
    title: 'Chewing Artifact',
    badge: 'Uncommon',
    description: 'Rhythmic muscle activity from mastication',
    content: {
      title: 'Chewing and Mastication Artifacts',
      text: `Chewing artifacts result from rhythmic activation of masticatory muscles, creating a distinctive pattern that can be dramatic in temporal electrodes.`,
      features: [
        'Rhythmic high-frequency bursts at chewing rate',
        'Maximum in temporal electrodes (T3, T4)',
        'Bilateral but may be asymmetric',
        'Synchronous with jaw movements on video',
        'Completely obscures underlying brain activity',
        'Frequency typically 1-2 Hz bursts of EMG'
      ],
      quiz: {
        question: 'Where is chewing artifact typically most prominent?',
        options: [
          'Occipital electrodes',
          'Frontal polar electrodes',
          'Temporal electrodes',
          'Vertex electrodes'
        ],
        correct: 2
      }
    },
    artifactType: 'chewing'
  }
];
