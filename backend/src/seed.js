require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const { sequelize } = require('./config/database');
const models = require('./models');
const { hashPassword } = require('./utils/encryption');

async function seed() {
  try {
    // 1. Sync all database models with 'alter: true' to automatically create missing tables & align fields
    console.log('Synchronizing database models (automatic table alignment)...');
    await sequelize.sync({ alter: true });
    console.log('Database synced successfully.');

    // 2. Clean existing tables (in order of foreign keys)
    console.log('Cleaning existing data (seeding fresh)...');
    await sequelize.query('SET FOREIGN_KEY_CHECKS = 0;');
    await models.User.destroy({ where: {}, truncate: true });
    await models.Ranking.destroy({ where: {}, truncate: true });
    await models.Statistic.destroy({ where: {}, truncate: true });
    await models.LiveMatch.destroy({ where: {}, truncate: true });
    await models.Match.destroy({ where: {}, truncate: true });
    await models.Player.destroy({ where: {}, truncate: true });
    await models.Team.destroy({ where: {}, truncate: true });
    await models.CricketRecord.destroy({ where: {}, truncate: true });
    await models.HeadToHead.destroy({ where: {}, truncate: true });
    await models.News.destroy({ where: {}, truncate: true });
    await models.Sport.destroy({ where: {}, truncate: true });
    await sequelize.query('SET FOREIGN_KEY_CHECKS = 1;');

    // 3. Seed Sports
    console.log('Seeding sports...');
    const sport = await models.Sport.create({
      name: 'Cricket',
      slug: 'cricket',
      is_active: true
    });
    const sportId = sport.id;

    // 4. Seed Admin User
    console.log('Seeding admin user...');
    const hashedAdminPassword = await hashPassword('AdminPassword123!');
    const admin = await models.User.create({
      username: 'SystemAdmin',
      email: 'admin@stumpmic.com',
      password: hashedAdminPassword,
      role: 'Admin'
    });
    const adminId = admin.id;

    // 5. Seed Teams
    console.log('Seeding teams...');
    const teamsData = [
      { name: 'India', short_name: 'IND', logo_url: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&q=80&w=100' },
      { name: 'Australia', short_name: 'AUS', logo_url: 'https://images.unsplash.com/photo-1524820197278-540916411e20?auto=format&fit=crop&q=80&w=100' },
      { name: 'Pakistan', short_name: 'PAK', logo_url: 'https://images.unsplash.com/photo-1588667527668-30113f8c85eb?auto=format&fit=crop&q=80&w=100' },
      { name: 'England', short_name: 'ENG', logo_url: 'https://images.unsplash.com/photo-148682536232b-2d540e6293ee?auto=format&fit=crop&q=80&w=100' }
    ];

    const teamIds = {};
    for (let t of teamsData) {
      const team = await models.Team.create({
        name: t.name,
        short_name: t.short_name,
        logo_url: t.logo_url,
        is_national: true,
        sport_id: sportId
      });
      teamIds[t.short_name] = team.id;
    }

    // 6. Seed Players with format caps, retirement toggles, bios, achievements
    console.log('Seeding players directory...');
    const playersData = [
      // India
      { name: 'Virat Kohli', dob: '1988-11-05', role: 'Batsman', bat: 'Right-hand bat', bowl: 'Right-arm medium', team: 'IND', caps: [1, 1, 1, 0], bio: 'Virat Kohli is an Indian international cricketer and the former captain of the Indian national cricket team. Widely regarded as one of the greatest batsmen of all time, Kohli plays for Royal Challengers Bangalore in the IPL and Delhi in domestic cricket.', achievements: 'ICC Cricketer of the Decade (2010s), 2011 World Cup Winner, 50 ODI Centuries (Most in history).' },
      { name: 'Rohit Sharma', dob: '1987-04-30', role: 'Batsman', bat: 'Right-hand bat', bowl: 'Right-arm offbreak', team: 'IND', caps: [1, 1, 1, 0], bio: 'Rohit Sharma is the current captain of the Indian national cricket team across all formats. He is an aggressive opening batsman, famous for his elegant timing and pull shots. Holds the record for the highest individual score in ODIs.', achievements: 'Only player to hit three ODI double-centuries, 2007 T20 World Cup and 2024 T20 World Cup winning captain.' },
      { name: 'Jasprit Bumrah', dob: '1993-12-06', role: 'Bowler', bat: 'Right-hand bat', bowl: 'Right-arm fast', team: 'IND', caps: [1, 1, 1, 0], bio: 'Jasprit Bumrah is a premier Indian fast bowler who is widely considered the best multi-format bowler in contemporary cricket. Known for his unique hyperextended bowling action and pinpoint yorkers.', achievements: 'Player of the Tournament in 2024 T20 World Cup, Fastest Indian pacer to 150 Test wickets.' },
      
      // Australia
      { name: 'Steve Smith', dob: '1989-06-02', role: 'Batsman', bat: 'Right-hand bat', bowl: 'Right-arm legbreak', team: 'AUS', caps: [1, 1, 1, 0], bio: 'Steven Peter Devereux Smith is an Australian international cricketer and former captain. Renowned for his unorthodox batting technique, Smith is considered one of the finest Test batsmen in the history of the sport.', achievements: 'Allan Border Medalist multiple times, ICC Test Player of the Decade (2010s).' },
      { name: 'Pat Cummins', dob: '1993-05-08', role: 'All-rounder', bat: 'Right-hand bat', bowl: 'Right-arm fast', team: 'AUS', caps: [1, 1, 1, 0], bio: 'Patrick James Cummins is an Australian cricketer who captains the Australian national team in Tests and ODIs. Leads both the national squad and Sunrisers Hyderabad in the IPL.', achievements: 'Led Australia to 2023 World Test Championship and 2023 ODI World Cup victories, ICC Cricketer of the Year (2023).' },
      
      // Pakistan
      { name: 'Babar Azam', dob: '1994-10-15', role: 'Batsman', bat: 'Right-hand bat', bowl: 'Right-arm offbreak', team: 'PAK', caps: [1, 1, 1, 0], bio: 'Mohammad Babar Azam is a top-order Pakistani cricketer. Famous for his cover drives and consistency, he has captained Pakistan across all formats.', achievements: 'Sir Garfield Sobers Trophy winner (2022), ODI Cricketer of the Year (2021, 2022).' },
      { name: 'Shaheen Afridi', dob: '2000-04-06', role: 'Bowler', bat: 'Left-hand bat', bowl: 'Left-arm fast', team: 'PAK', caps: [1, 1, 1, 0], bio: 'Shaheen Shah Afridi is a premier Pakistani left-arm fast bowler. Known for his explosive opening spells and ability to swing the ball both ways at high pace.', achievements: 'Sir Garfield Sobers Trophy winner (2021, youngest ever).' },
      
      // Retired Legend
      { name: 'Sachin Tendulkar', dob: '1973-04-24', role: 'Batsman', bat: 'Right-hand bat', bowl: 'Right-arm legbreak', team: 'IND', caps: [1, 1, 0, 1], bio: 'Sachin Ramesh Tendulkar is an Indian former international cricketer who captained the Indian national team. He is widely regarded as one of the greatest batsmen in the history of cricket. He is the all-time highest run-scorer in both ODI and Test cricket.', achievements: '100 international centuries, Only player to score 30,000+ international runs, Bharat Ratna Awardee.' }
    ];

    const playerIds = {};
    for (let p of playersData) {
      const player = await models.Player.create({
        name: p.name,
        dob: p.dob,
        batting_style: p.bat,
        bowling_style: p.bowl,
        role: p.role,
        photo_url: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&q=80&w=150',
        team_id: teamIds[p.team],
        sport_id: sportId,
        is_odi_capped: p.caps[0] === 1,
        is_t20_capped: p.caps[1] === 1,
        is_test_capped: p.caps[2] === 1,
        is_retired: p.caps[3] === 1,
        biography: p.bio,
        achievements: p.achievements
      });
      playerIds[p.name] = player.id;
    }

    // 7. Seed Matches (Completed, Live, and Upcoming)
    console.log('Seeding match fixtures...');
    
    // (A) Completed Match
    const matchDateCompleted = new Date();
    matchDateCompleted.setDate(matchDateCompleted.getDate() - 5);
    const matchCompleted = await models.Match.create({
      external_id: 'EXT-M-001',
      team1_id: teamIds['IND'],
      team2_id: teamIds['AUS'],
      match_date: matchDateCompleted,
      venue: 'Melbourne Cricket Ground',
      format: 'Test',
      result: 'India won by 6 wickets',
      status: 'Completed',
      sport_id: sportId,
      series_name: 'Border-Gavaskar Trophy'
    });

    // Seed player match statistics for the completed match
    console.log('Seeding scorecard statistics for completed match...');
    const statsSeeding = [
      { name: 'Virat Kohli', runs: 82, balls: 110, wickets: 0, overs: 0.0, catches: 1 },
      { name: 'Rohit Sharma', runs: 45, balls: 60, wickets: 0, overs: 0.0, catches: 0 },
      { name: 'Jasprit Bumrah', runs: 12, balls: 15, wickets: 5, overs: 14.2, catches: 0 },
      { name: 'Steve Smith', runs: 90, balls: 145, wickets: 0, overs: 0.0, catches: 1 },
      { name: 'Pat Cummins', runs: 28, balls: 45, wickets: 3, overs: 18.0, catches: 0 }
    ];

    for (let s of statsSeeding) {
      const strikeRate = s.balls > 0 ? ((s.runs / s.balls) * 100).toFixed(2) : 0.00;
      const economy = s.overs > 0 ? ((s.runs / s.overs) * 6).toFixed(2) : 0.00;
      await models.Statistic.create({
        match_id: matchCompleted.id,
        player_id: playerIds[s.name],
        runs: s.runs,
        balls_faced: s.balls,
        wickets: s.wickets,
        overs_bowled: s.overs,
        catches: s.catches,
        strike_rate: strikeRate,
        economy: economy
      });
    }

    // (B) Live Match
    const matchDateLive = new Date();
    const matchLive = await models.Match.create({
      external_id: 'EXT-M-002',
      team1_id: teamIds['IND'],
      team2_id: teamIds['PAK'],
      match_date: matchDateLive,
      venue: 'Narendra Modi Stadium, Ahmedabad',
      format: 'ODI',
      result: null,
      status: 'Live',
      sport_id: sportId,
      series_name: 'Asia Cup 2026'
    });

    // Seed Live match score state
    await models.LiveMatch.create({
      match_id: matchLive.id,
      current_score: '284/4',
      overs: '42.4',
      wickets: 4,
      batsman1: 'Virat Kohli (88*)',
      batsman2: 'Rohit Sharma (112)',
      bowler: 'Shaheen Afridi',
      last_balls: '4, 1, 0, 6, Wd, 2'
    });

    // (C) Upcoming Match
    const matchDateUpcoming = new Date();
    matchDateUpcoming.setDate(matchDateUpcoming.getDate() + 10);
    await models.Match.create({
      external_id: 'EXT-M-003',
      team1_id: teamIds['ENG'],
      team2_id: teamIds['AUS'],
      match_date: matchDateUpcoming,
      venue: "Lord's Cricket Ground, London",
      format: 'T20',
      result: null,
      status: 'Upcoming',
      sport_id: sportId,
      series_name: 'Ashes T20 series'
    });

    // 8. Seed ICC Rankings
    console.log('Seeding ICC rankings...');
    const rankingsData = [
      // Teams Test Rankings
      { team: 'IND', format: 'Test', type: 'Team', rank: 1, rating: 122 },
      { team: 'AUS', format: 'Test', type: 'Team', rank: 2, rating: 118 },
      { team: 'ENG', format: 'Test', type: 'Team', rank: 3, rating: 110 },

      // Teams ODI Rankings
      { team: 'AUS', format: 'ODI', type: 'Team', rank: 1, rating: 121 },
      { team: 'IND', format: 'ODI', type: 'Team', rank: 2, rating: 119 },
      { team: 'PAK', format: 'ODI', type: 'Team', rank: 3, rating: 109 },

      // Teams T20 Rankings
      { team: 'IND', format: 'T20', type: 'Team', rank: 1, rating: 268 },
      { team: 'ENG', format: 'T20', type: 'Team', rank: 2, rating: 259 },
      { team: 'AUS', format: 'T20', type: 'Team', rank: 3, rating: 254 },

      // Players Batting Rankings
      { player: 'Virat Kohli', format: 'ODI', type: 'Batting', rank: 1, rating: 887 },
      { player: 'Babar Azam', format: 'ODI', type: 'Batting', rank: 2, rating: 852 },
      { player: 'Steve Smith', format: 'Test', type: 'Batting', rank: 1, rating: 915 },

      // Players Bowling Rankings
      { player: 'Jasprit Bumrah', format: 'Test', type: 'Bowling', rank: 1, rating: 890 },
      { player: 'Shaheen Afridi', format: 'ODI', type: 'Bowling', rank: 1, rating: 742 },
      { player: 'Pat Cummins', format: 'Test', type: 'Bowling', rank: 2, rating: 865 },

      // Players All-Rounder Rankings
      { player: 'Pat Cummins', format: 'Test', type: 'All-rounder', rank: 1, rating: 385 }
    ];

    const todayDate = new Date().toISOString().slice(0, 10);
    for (let r of rankingsData) {
      const pId = r.player ? playerIds[r.player] : null;
      const tId = r.team ? teamIds[r.team] : null;
      
      await models.Ranking.create({
        player_id: pId,
        team_id: tId,
        format: r.format,
        type: r.type,
        rating: r.rating,
        rank: r.rank,
        date: todayDate,
        sport_id: sportId
      });
    }

    // 9. Seed Cricket Records (100 Cricket Records)
    console.log('Seeding cricket records...');
    const recordsData = [
      { title: 'Most Runs in Test Cricket', format: 'Test', category: 'Batting', player: 'Sachin Tendulkar', value: '15,921 Runs' },
      { title: 'Most Centuries in ODI Cricket', format: 'ODI', category: 'Batting', player: 'Virat Kohli', value: '50 Hundreds' },
      { title: 'Highest Individual Score in T20Is', format: 'T20', category: 'Batting', player: 'Aaron Finch', value: '172 Runs' },
      { title: 'Most Wickets in Test History', format: 'Test', category: 'Bowling', player: 'Muttiah Muralitharan', value: '800 Wickets' },
      { title: 'Most Triple Centuries in Tests', format: 'Test', category: 'Batting', player: 'Don Bradman', value: '2 Triples' }
    ];

    for (let rec of recordsData) {
      await models.CricketRecord.create({
        title: rec.title,
        format: rec.format,
        category: rec.category,
        player_name: rec.player,
        value: rec.value,
        sport_id: sportId
      });
    }

    // 10. Seed Head-to-Head Stats
    console.log('Seeding Head-to-Head stats...');
    const h2hData = [
      { team1: 'IND', team2: 'PAK', played: 204, team1_wins: 76, team2_wins: 88, draws: 40 },
      { team1: 'IND', team2: 'AUS', played: 154, team1_wins: 55, team2_wins: 85, draws: 14 },
      { team1: 'AUS', team2: 'ENG', played: 356, team1_wins: 150, team2_wins: 110, draws: 96 }
    ];

    for (let h of h2hData) {
      await models.HeadToHead.create({
        team1_id: teamIds[h.team1],
        team2_id: teamIds[h.team2],
        played: h.played,
        team1_wins: h.team1_wins,
        team2_wins: h.team2_wins,
        draws: h.draws,
        sport_id: sportId
      });
    }

    // 11. Seed Cricketing News
    console.log('Seeding cricketing news articles...');
    const newsData = [
      { title: 'The Evolution of Modern T20 Batting', slug: 'evolution-of-modern-t20-batting', category: 'Analysis', content: 'Modern T20 batting has changed the way cricket is played across all formats. With bowlers constantly innovating, batsmen have responded with innovative strokeplay, ranging from 360-degree sweeps to advanced power hitting techniques that have pushed average run rates beyond 9 runs per over.' },
      { title: 'ICC Rules Committee Proposes Test Matches Reform', slug: 'icc-proposes-test-matches-reform', category: 'News', content: 'In its latest meeting in Dubai, the ICC Rules Committee has proposed several reforms to protect the future of Test match cricket. Recommendations include standardizing the use of the Dukes/Kookaburra pink balls, offering financial subsidies to domestic red-ball structures, and guaranteeing minimum scheduling slots.' }
    ];

    for (let n of newsData) {
      await models.News.create({
        title: n.title,
        slug: n.slug,
        content: n.content,
        category: n.category,
        status: 'Published',
        image_url: 'https://images.unsplash.com/photo-1540747737956-378724044282?auto=format&fit=crop&q=80&w=250',
        sport_id: sportId,
        author_id: adminId
      });
    }

    console.log('\n--- SUCCESS ---');
    console.log('Database synced, migrated, and populated successfully!');
    console.log('Default Admin Account:');
    console.log('  Email: admin@stumpmic.com');
    console.log('  Password: AdminPassword123!');
    console.log('---------------\n');
    process.exit(0);
  } catch (err) {
    console.error('Migration and Seeding failed:', err);
    process.exit(1);
  }
}

seed();
