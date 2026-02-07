/**
 * 🎵 Setup Music Player
 * 
 * เพิ่มโค้ดนี้ลงใน src/index.js หลังสร้าง client
 */

const { Player } = require('discord-player');
const logger = require('./utils/logger');

function setupMusicPlayer(client) {
  try {
    // สร้าง Player instance
    const player = new Player(client, {
      ytdlOptions: {
        quality: 'highestaudio',
        highWaterMark: 1 << 25,
      }
    });

    // เพิ่ม Player ไป client
    client.player = player;

    // Event: Playlist create
    player.on('playlistAdd', (queue, playlist) => {
      logger.success(`Playlist "${playlist.title}" added (${playlist.tracks.length} tracks)`);
    });

    // Event: Track add
    player.on('trackAdd', (queue, track) => {
      logger.success(`Track "${track.title}" added to queue`);
    });

    // Event: Bot disconnect
    player.on('botDisconnect', (queue) => {
      logger.info('Bot disconnected from voice channel');
    });

    // Event: Channel empty
    player.on('channelEmpty', (queue) => {
      logger.info('Voice channel is empty, leaving...');
    });

    // Event: Queue end
    player.on('queueEnd', (queue) => {
      logger.info('Queue has ended');
    });

    // Event: Connection create
    player.on('connectionCreate', (queue) => {
      logger.success('Music connection established');
    });

    // Event: Error
    player.on('error', (queue, error) => {
      logger.error(`Music Error (${queue.guild.id}): ${error.message}`);
    });

    // Event: Connection error
    player.on('connectionError', (queue, error) => {
      logger.error(`Connection Error (${queue.guild.id}): ${error.message}`);
    });

    // Event: Track start
    player.on('trackStart', (queue, track) => {
      const channel = queue.metadata.channel;
      if (channel) {
        const embed = {
          color: 0x5865F2,
          title: '🎵 Now Playing',
          description: `**${track.title}**`,
          fields: [
            { name: 'Artist', value: track.author || 'Unknown', inline: true },
            { name: 'Duration', value: `${Math.floor(track.duration / 1000)}s`, inline: true },
            { name: 'Requested by', value: `<@${track.requestedBy.id}>`, inline: true }
          ],
          thumbnail: { url: track.thumbnail }
        };
        channel.send({ embeds: [embed] }).catch(() => {});
      }
    });

    // Event: Track end
    player.on('trackEnd', (queue, track) => {
      logger.info(`Track ended: "${track.title}"`);
    });

    logger.success('Music Player initialized');
    return player;

  } catch (error) {
    logger.error('Failed to initialize music player', error);
    return null;
  }
}

module.exports = { setupMusicPlayer };

/**
 * 📝 Usage in src/index.js:
 * 
 * const { setupMusicPlayer } = require('./setupMusicPlayer');
 * 
 * client.once('ready', () => {
 *   setupMusicPlayer(client);
 * });
 * 
 * OR directly after client creation:
 * 
 * const player = setupMusicPlayer(client);
 */
