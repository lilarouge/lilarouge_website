export interface MediaItem {
  type: 'image' | 'video'
  src: string
}

export interface Piece {
  slug: string
  title: string
  subtitle: string
  text: string
  media: MediaItem[]
  performedAt?: string[]
  supportedBy?: string[]
  comment?: string
}

const pieces: Piece[] = [
  {
    slug: "balade",
    title: "Balade",
    subtitle: "Duet, 2016",
    text: `Balade is a duet about love and the invisible link that allows two people to walk side by side without needing to be together.
Through near-stillness and subtle gestures, the piece reveals a quiet dialogue of intimacy.
Its minimalist language amplifies every movement, showing the strength of love in its simplest form.`,

    media: [
      { type: "image", src: "/pieces/balade/balade_HP.jpg" },
      { type: "video", src: "/pieces/balade/Balade Teaser.mov" },
      { type: "image", src: "/pieces/balade/balade_1.jpg" },
      { type: "image", src: "/pieces/balade/balade_2.jpg" }
      
    ],

    performedAt: [
      "Zichi Theater"
    ],

    supportedBy: [
      "Kibbutz Contemporary Dance Company",
      "Masa Dance Journey"
    ]
  },

  {
    slug: "aquilone",
    title: "Aquilone",
    subtitle: "Duet, 2016",
    text: `Aquilone is a high-energy duet where dance meets martial arts.
One dancer pushes his limits in constant motion while the other stays strikingly still, creating a charged tension between them.
The piece explores power, resistance, and the pull of love: two bodies drawn together but never fully colliding.`,

    media: [
      { type: "image", src: "/pieces/aquilone/aquilone_HP.jpg" },
      { type: "video", src: "/pieces/aquilone/Aquilone Teaser.mp4" },
      { type: "image", src: "/pieces/aquilone/aquilone_1.jpg" },
      { type: "image", src: "/pieces/aquilone/aquilone_2.jpg" }
      
    ],

    performedAt: [
      "Sadna dance Studio",
      "Tmuna Theater",
      "Habait Theater"
    ],

    supportedBy: [
      "Intima Dance Festival"
    ]
  },

  {
    slug: "pagliaccio",
    title: "Pagliaccio",
    subtitle: "Solo, 2017",
    text: `Pagliaccio is a powerful solo about the role of women in society.
Lilà shifts between victim, fighter, and clown, exposing the pressure to smile through pain.
Inspired by Commedia dell’Arte, the piece mixes theatre and movement to reveal how a woman’s silence, trauma, and resilience can all exist behind a single mask.`,

    media: [
      { type: "image", src: "/pieces/pagliaccio/pagliaccio_HP.jpg" },
      { type: "video", src: "/pieces/pagliaccio/Teaser Pagliaccio.mov" },
      { type: "image", src: "/pieces/pagliaccio/pagliaccio_1.jpg" },
      { type: "image", src: "/pieces/pagliaccio/pagliaccio_2.jpg" }
      
    ],

    performedAt: [
      "Kelim Choregraphical Center",
      "Habait Theater",
      "Yasmeen Goder Dance Center",
      "Super Cinema di Tuscania"
    ],

    supportedBy: [
      "Kelim Choreographical Center",
      "Twain Festival"
    ]
  },
    {
    slug: "yellow-princess",
    title: "The Yellow Princess",
    subtitle: "Opera by Camille Saint Saëns, 2025",
    text: `The Yellow Princess is a surreal opera by Saint-Saëns, blending fantasy, obsession, and dreamlike imagery.
The story follows a man who becomes dangerously captivated by the portrait of a Japanese woman, blurring reality and illusion.
Its music shifts between lyrical beauty and eerie tension, deepening the psychological journey.
This work invites the audience into a world where desire, imagination, and madness collide.`,
    comment: "The premier was canceled due to the war",

    media: [
      { type: "image", src: "/pieces/yellow-princess/yellow_princess_HP.jpg" },
      { type: "video", src: "/pieces/yellow-princess/yellow-princess teaser.mov" },
      { type: "image", src: "/pieces/yellow-princess/yellow-princess_1.jpg" }
      
    ],

    performedAt: [
      "Theater of Jerusalem",
      "Habait Theater",
    ],

    supportedBy: [
      "Opera of Jerusalem",
      "Symphonic Orchestra of Jerusalem"
    ]
  },
    {
    slug: "14-state-of-mind",
    title: "14 State of mind",
    subtitle: "Digital choregraphy, 2020",
    text: `During quarantine, I created a video every day for 14 days, using the rooms of my apartment as my sets. Inspired by Ziva Postec, editor of Shoah, the project explored storytelling and memory through everyday spaces.`,
    comment: "The piece was premiered on Instagram",

    media: [
      { type: "image", src: "/pieces/14state/14state_HP.jpg" },
      { type: "video", src: "/pieces/14state/14state_1.mp4" },
      { type: "video", src: "/pieces/14state/14state_2.mov" },
      { type: "video", src: "/pieces/14state/14state_3.mov" },

      
    ],

    performedAt: [

    ],

    supportedBy: [
      
    ]
  },
      {
    slug: "off-screen",
    title: "Off Screen",
    subtitle: "Digital Choreography & Immersive Installation, 2021",
    text: `Off-Screen is a dance project born during lockdown, with dancers in glass cubes while their performances are experienced through videos on your phone.
Each QR-coded video shows a dancer’s private space, turning kitchens and living rooms into temporary stages.
The piece explores presence, intimacy, and connection in a world where live performance went digital.
Audiences can interact and contribute to an online archive, extending the performance beyond the physical space.`,
    

    media: [
      { type: "image", src: "/pieces/off-screen/off-screen_HP.jpg" },
      { type: "video", src: "/pieces/off-screen/off-screen teaser.mov" },
      { type: "image", src: "/pieces/off-screen/off-screen_1.jpg" },
      { type: "image", src: "/pieces/off-screen/off-screen_3.jpg" },
      { type: "image", src: "/pieces/off-screen/off-screen_2.jpg" },
      
      
    ],

    performedAt: [
      "Tmuna Theatre",
      "Jaffa 101",
    ],

    supportedBy: [
      "Intima Dance Festival",
      "Jaffa 101 Festival"
    ]
  },
       {
    slug: "map-us",
    title: "MapUs",
    subtitle: "Digital Choreography & Immersive Installation, 2021",
    text: `MAP-UP transforms personal testimonies from Israelis and Palestinians into a dynamic digital map, where each point represents a story.
Using machine learning, points move, converge, and drift apart, reflecting patterns of connection and separation.
The project turns human experiences into movement, offering a poetic reflection on unity and distance during conflict.
By merging code and art, MAP-UP visualizes emotional landscapes in a time when physical contact is limited.`,
    comment:"Piece will be premiered in 2026",

    media: [
      { type: "image", src: "/pieces/map-us/map-us_HP.jpg" }      
    ],

    performedAt: [

    ],

    supportedBy: [

    ]
  },
        {
    slug: "tribus",
    title: "Tribus",
    subtitle: "Choreography with live musician, 2015",
    text: `In Tribus, dancers perform blindfolded, navigating space through sound and touch, exploring the shift from individuality to unity.
Their movements interact with five live musicians, creating a dynamic dialogue between body and sound.
The absence of sight heightens awareness, turning each gesture into a collective rhythm and expression.
The piece reflects on trust, vulnerability, and connection beyond vision, revealing freedom through shared experience.`,
    

    media: [
      { type: "image", src: "/pieces/tribus/tribus_HP.jpg" },
      { type: "video", src: "/pieces/tribus/Tribus teaser.mov" },
      { type: "image", src: "/pieces/tribus/tribus_1.jpg" },
      { type: "image", src: "/pieces/yalda==----------/tribus_2.jpg" },
      
      
    ],

    performedAt: [
      "Auditorium Maurice Ravel",
      "Auditorium Marcel Landowski",
      "Orange Foundation",
      "Le bougeoir- Paris"
    ],

    supportedBy: [
      "Pole Supérieur of Paris",
      "Conservatoire of Paris"
    ]
  },
          {
    slug: "yalda",
    title: "Yalda",
    subtitle: "Choreography with live musician and video imersive, 2016",
    text: `Yalda was originally created on LaStation’s rooftop, where wind, open space, and natural elements influenced the movement.
The dancer moves like an albatross, balancing strength and fragility, with choreography evolving in dialogue with the environment.
Collaborations with videomakers and a sound designer add cinematic and sonic layers, enriching the sensory experience.
The piece explores how movement adapts to space, turning surroundings into an active part of the performance.`,
    

    media: [
      { type: "image", src: "/pieces/yalda/yalda_HP.jpg" },
      { type: "video", src: "/pieces/yalda/yalda teaser.mp4" },
      { type: "image", src: "/pieces/yalda/yalda_1.jpg" },
      { type: "image", src: "/pieces/yalda/yalda_2.jpg" },
      
      
    ],

    performedAt: [
      "LaStation",
      "Habait Theater",
    ],

    supportedBy: [
      "Massarone- Cultural association",
      "Alessano City Hall"
    ]
  },
            {
    slug: "essence",
    title: "Voyage à la recherche de l'essence",
    subtitle: "Choreography with Stefan Rougier, Nicolas Rugolino & Alessandro Raeli, 2018",
    text: `This piece brings improvisation dancers back to the roots of a shared rhythm, searching for instinctive connection and self-discovery.
Together with drummer Stefan Rougier, concrete music composer Alessandro Reali, and saxophonist Nicolas Rugolino, movement and sound unfold in real time.
The performers follow intuition rather than structure, letting rhythm guide their interactions.
The work explores how instinct, presence, and collective pulse shape a return to our essential selves.`,
    

    media: [
      { type: "image", src: "/pieces/essence/essence_HP.jpg" },
      { type: "video", src: "/pieces/essence/essence teaser.mov" },
      { type: "image", src: "/pieces/essence/essence_1.jpg" },
      { type: "image", src: "/pieces/essence/essence_2.jpg" },
      {type: "image", src: "/pieces/essence/essence_3.jpg" },
      
      
    ],

    performedAt: [
      "Liquilab",
      "Equilibrio Dynamico",
    ],

    supportedBy: [
      "Associazione Culturale Tricase",
      "Equilibrio Dynamico"
    ]
  },
           {
    slug: "kikayon",
    title: "Kikayon",
    subtitle: "Choreography with the painter's installation Ron Chen, 2023",
    text: `Kikayon, premiered at the Hezi Cohen Gallery in Tel Aviv, is a collaboration between choreographer Lilà Rouge and artist Ron Chen. Inside a fogged glass box, a nude performer moves in slow motion, shifting through poses drawn from Chen’s paintings and his themes of nomadism and the search for space.
The performer’s body meets the glass surface, merging with Chen’s world of displacement and reflection. The work creates an intimate, vulnerable atmosphere, exploring transformation and the fluidity of identity.
Each slow transition foregrounds the act of becoming, revealing strength and fragility in constant motion. As viewers step away, the figure blurs, offering an impressionistic image that captures the essence of change rather than its precise contours.`,
    

    media: [
      { type: "image", src: "/pieces/kikayon/kikayon_HP.jpg" },
      { type: "video", src: "/pieces/kikayon/kikayon teaser.mp4" },
      { type: "image", src: "/pieces/kikayon/kikayon_1.jpg" },
      { type: "image", src: "/pieces/kikayon/kikayon_2.jpg" },
      
      
    ],

    performedAt: [
      "Hezi Cohen Gallery",
    ],

    supportedBy: [
      "Hezi Cohen Gallery",
      "Ron Chen Studio"
    ]
  },
             {
    slug: "alivetime",
    title: "ALIVETIME",
    subtitle: "Choreography co created by Lila Rouge, Gianni Notarnicola & Billy Barry, 2023",
    text: `Alivetime unfolds across three chapters, tracing journeys of transformation, resilience, and self-discovery through movement and emotion.
Echoing the spirit of Andersen’s tales, each section blends joy and sorrow, revealing characters shaped by choice, challenge, and inner growth.
The first chapter follows a figure navigating fear and hope; the second highlights quiet strength and vulnerability; the third celebrates presence, connection, and self-love.
Together, these chapters form a shared landscape of change, inviting the audience into a world where identity evolves with every gesture.`,
    

    media: [
      { type: "image", src: "/pieces/alivetime/alivetime_HP.jpg" },
      { type: "video", src: "/pieces/alivetime/alivetime teaser.mp4" },
      { type: "image", src: "/pieces/alivetime/alivetime_1.jpg" },
      { type: "image", src: "/pieces/alivetime/alivetime_2.jpg" },
      { type: "image", src: "/pieces/alivetime/alivetime_3.jpg" }
      
      
    ],

    performedAt: [
      "Contemporary Center of Art Tel Aviv, Jaffa",
      "Inbal Dance Theater"
    ],

    supportedBy: [
      "Contemporary Center of Art Tel Aviv, Jaffa",
      "Batsheva dance company",
    
    ]
  },
               {
    slug: "syncretismus",
    title: "Syncretismus",
    subtitle: "Dramaturgy & Rehearsal direction by Lilà Rouge, choreography Ivelisse Gonzalez, music by Pablo Ordas, 2023",
    text: `Syncretismus is a flamenco project that traces the performers’ roots in Cuba, blending Afro-Cuban dance and rhythm with the evolving language of flamenco.
The piece explores how cultural lineages intersect, revealing the shared pulse that connects African, Caribbean, and Spanish traditions.
Movement and music unfold in real time, highlighting the fusion of heritage, identity, and improvisation.
Through this dialogue of cultures, Syncretismus celebrates transformation, hybridity, and the deep rhythms that shape personal and collective history.`,
    

    media: [
      { type: "image", src: "/pieces/syncretismus/syncretismus_HP.jpg" },
      /*{ type: "video", src: "/pieces/syncretismus/syncretismus teaser.mp4" },*/
      { type: "image", src: "/pieces/syncretismus/syncretismus_1.jpg" },
      { type: "image", src: "/pieces/syncretismus/syncretismus_2.jpg" },
      { type: "image", src: "/pieces/syncretismus/syncretismus_3.jpg" }
      
      
    ],

    performedAt: [
      "Habait Theater",
      "Rotaract Paris Quai d'Orsay"
    ],

    supportedBy: [
      "Flex Flamenco Dance Festival",
  
    
    ]
  },
]

export default pieces
