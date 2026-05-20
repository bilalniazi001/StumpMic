const User = require('./User.model');
const Player = require('./Player.model');
const Team = require('./Team.model');
const Match = require('./Match.model');
const LiveMatch = require('./LiveMatch.model');
const Ranking = require('./Ranking.model');
const News = require('./News.model');
const Award = require('./Award.model');
const Statistic = require('./Statistic.model');
const Sport = require('./Sport.model');
const CricketRecord = require('./CricketRecord.model');
const HeadToHead = require('./HeadToHead.model');

// Associations
Match.hasOne(LiveMatch, { as: 'live_data', foreignKey: 'match_id' });
LiveMatch.belongsTo(Match, { foreignKey: 'match_id' });

Match.belongsTo(Team, { as: 'team1', foreignKey: 'team1_id' });
Match.belongsTo(Team, { as: 'team2', foreignKey: 'team2_id' });

Team.hasMany(Match, { as: 'matches_as_team1', foreignKey: 'team1_id' });
Team.hasMany(Match, { as: 'matches_as_team2', foreignKey: 'team2_id' });

Player.belongsTo(Team, { foreignKey: 'team_id' });
Team.hasMany(Player, { foreignKey: 'team_id' });

News.belongsTo(User, { as: 'author', foreignKey: 'author_id' });
User.hasMany(News, { as: 'articles', foreignKey: 'author_id' });

// Sport Associations
Sport.hasMany(Team, { foreignKey: 'sport_id' });
Team.belongsTo(Sport, { foreignKey: 'sport_id' });

Sport.hasMany(Player, { foreignKey: 'sport_id' });
Player.belongsTo(Sport, { foreignKey: 'sport_id' });

Sport.hasMany(Match, { foreignKey: 'sport_id' });
Match.belongsTo(Sport, { foreignKey: 'sport_id' });

Sport.hasMany(News, { foreignKey: 'sport_id' });
News.belongsTo(Sport, { foreignKey: 'sport_id' });

Sport.hasMany(Ranking, { foreignKey: 'sport_id' });
Ranking.belongsTo(Sport, { foreignKey: 'sport_id' });

// HeadToHead Team Associations
HeadToHead.belongsTo(Team, { as: 'team1', foreignKey: 'team1_id' });
HeadToHead.belongsTo(Team, { as: 'team2', foreignKey: 'team2_id' });

module.exports = {
  User,
  Player,
  Team,
  Match,
  LiveMatch,
  Ranking,
  News,
  Award,
  Statistic,
  Sport,
  CricketRecord,
  HeadToHead
};
