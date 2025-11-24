// Movie data with different categories
const movieData = {
    horror: [
        {
            id: 'conjuring',
            title: 'The Conjuring',
            year: '2013',
            duration: '112 min',
            genre: 'Horror, Mystery, Thriller',
            rating: 4.3,
            description: 'Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence in their farmhouse.',
            poster: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            cast: ['Vera Farmiga', 'Patrick Wilson', 'Lili Taylor', 'Ron Livingston']
        },
        {
            id: 'it',
            title: 'IT',
            year: '2017',
            duration: '135 min',
            genre: 'Horror, Thriller',
            rating: 4.1,
            description: 'In the summer of 1989, a group of bullied kids band together to destroy a shape-shifting monster.',
            poster: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            cast: ['Bill Skarsgård', 'Jaeden Martell', 'Finn Wolfhard', 'Sophia Lillis']
        },
        {
            id: 'hereditary',
            title: 'Hereditary',
            year: '2018',
            duration: '127 min',
            genre: 'Horror, Drama, Mystery',
            rating: 4.2,
            description: 'A grieving family is haunted by tragedy and disturbing secrets.',
            poster: 'https://images.unsplash.com/photo-1520637836862-4d197d17c90a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            cast: ['Toni Collette', 'Alex Wolff', 'Milly Shapiro', 'Gabriel Byrne']
        }
    ],
    anime: [
        {
            id: 'spirited-away',
            title: 'Spirited Away',
            year: '2001',
            duration: '125 min',
            genre: 'Animation, Adventure, Family',
            rating: 4.6,
            description: 'During her family\'s move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods and witches.',
            poster: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            cast: ['Rumi Hiiragi', 'Miyu Irino', 'Mari Natsuki', 'Takashi Naito']
        },
        {
            id: 'your-name',
            title: 'Your Name',
            year: '2016',
            duration: '106 min',
            genre: 'Animation, Drama, Romance',
            rating: 4.4,
            description: 'Two teenagers share a profound, magical connection upon discovering they are swapping bodies.',
            poster: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            cast: ['Ryunosuke Kamiki', 'Mone Kamishiraishi', 'Masami Nagasawa']
        },
        {
            id: 'demon-slayer',
            title: 'Demon Slayer: Mugen Train',
            year: '2020',
            duration: '117 min',
            genre: 'Animation, Action, Adventure',
            rating: 4.5,
            description: 'Tanjiro and his friends board the Infinity Train to investigate demon disappearances.',
            poster: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            cast: ['Natsuki Hanae', 'Satomi Sato', 'Hiro Shimono', 'Yoshitsugu Matsuoka']
        }
    ],
    adventure: [
        {
            id: 'spiderman',
            title: 'Spider-Man: No Way Home',
            year: '2021',
            duration: '148 min',
            genre: 'Action, Adventure, Fantasy',
            rating: 4.7,
            description: 'Peter Parker\'s secret identity is revealed to the entire world. Desperate for help, Peter turns to Doctor Strange.',
            poster: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            cast: ['Tom Holland', 'Zendaya', 'Benedict Cumberbatch', 'Jacob Batalon']
        },
        {
            id: 'indiana-jones',
            title: 'Indiana Jones: Raiders of the Lost Ark',
            year: '1981',
            duration: '115 min',
            genre: 'Action, Adventure',
            rating: 4.5,
            description: 'Archaeologist Indiana Jones races against time to find the legendary Ark of the Covenant.',
            poster: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            cast: ['Harrison Ford', 'Karen Allen', 'Paul Freeman', 'Ronald Lacey']
        },
        {
            id: 'jurassic-park',
            title: 'Jurassic Park',
            year: '1993',
            duration: '127 min',
            genre: 'Adventure, Sci-Fi, Thriller',
            rating: 4.4,
            description: 'A pragmatic paleontologist visiting an almost complete theme park is tasked with protecting a couple of kids.',
            poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            cast: ['Sam Neill', 'Laura Dern', 'Jeff Goldblum', 'Richard Attenborough']
        }
    ],
    thriller: [
        {
            id: 'inception',
            title: 'Inception',
            year: '2010',
            duration: '148 min',
            genre: 'Action, Sci-Fi, Thriller',
            rating: 4.8,
            description: 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.',
            poster: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            cast: ['Leonardo DiCaprio', 'Marion Cotillard', 'Tom Hardy', 'Ellen Page']
        },
        {
            id: 'dark-knight',
            title: 'The Dark Knight',
            year: '2008',
            duration: '152 min',
            genre: 'Action, Crime, Drama',
            rating: 4.9,
            description: 'Batman faces the Joker, a criminal mastermind who wants to plunge Gotham City into anarchy.',
            poster: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart', 'Michael Caine']
        },
        {
            id: 'shutter-island',
            title: 'Shutter Island',
            year: '2010',
            duration: '138 min',
            genre: 'Mystery, Thriller',
            rating: 4.3,
            description: 'A U.S. Marshal investigates the disappearance of a murderer who escaped from a hospital for the criminally insane.',
            poster: 'https://images.unsplash.com/photo-1520637836862-4d197d17c90a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            cast: ['Leonardo DiCaprio', 'Mark Ruffalo', 'Ben Kingsley', 'Michelle Williams']
        }
    ],
    scientific: [
        {
            id: 'interstellar',
            title: 'Interstellar',
            year: '2014',
            duration: '169 min',
            genre: 'Adventure, Drama, Sci-Fi',
            rating: 4.6,
            description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
            poster: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain', 'Michael Caine']
        },
        {
            id: 'martian',
            title: 'The Martian',
            year: '2015',
            duration: '144 min',
            genre: 'Adventure, Drama, Sci-Fi',
            rating: 4.4,
            description: 'An astronaut becomes stranded on Mars after his team assume him dead, and must rely on his ingenuity to survive.',
            poster: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            cast: ['Matt Damon', 'Jessica Chastain', 'Kristen Wiig', 'Jeff Daniels']
        },
        {
            id: 'gravity',
            title: 'Gravity',
            year: '2013',
            duration: '91 min',
            genre: 'Drama, Sci-Fi, Thriller',
            rating: 4.2,
            description: 'Two astronauts work together to survive after an accident leaves them stranded in space.',
            poster: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            cast: ['Sandra Bullock', 'George Clooney', 'Ed Harris', 'Orto Ignatiussen']
        }
    ],
    'real-story': [
        {
            id: 'social-network',
            title: 'The Social Network',
            year: '2010',
            duration: '120 min',
            genre: 'Biography, Drama',
            rating: 4.3,
            description: 'The story of how Facebook was created and the legal battles that followed.',
            poster: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            cast: ['Jesse Eisenberg', 'Andrew Garfield', 'Justin Timberlake', 'Rooney Mara']
        },
        {
            id: 'wolf-wall-street',
            title: 'The Wolf of Wall Street',
            year: '2013',
            duration: '180 min',
            genre: 'Biography, Comedy, Crime',
            rating: 4.4,
            description: 'Based on the true story of Jordan Belfort and his rise and fall on Wall Street.',
            poster: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            cast: ['Leonardo DiCaprio', 'Jonah Hill', 'Margot Robbie', 'Matthew McConaughey']
        },
        {
            id: 'beautiful-mind',
            title: 'A Beautiful Mind',
            year: '2001',
            duration: '135 min',
            genre: 'Biography, Drama',
            rating: 4.5,
            description: 'The story of John Nash, a brilliant mathematician who struggles with schizophrenia.',
            poster: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            cast: ['Russell Crowe', 'Jennifer Connelly', 'Ed Harris', 'Paul Bettany']
        }
    ]
};