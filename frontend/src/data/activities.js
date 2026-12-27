import { MessageCircle, Music, Gamepad2, Wind, PlayCircle, Smile } from 'lucide-react'
export const activities = [
  { title: 'Chat', description: "Talk, reflect, and express what's on your mind.", icon: MessageCircle, path: '/chat', tint: 'bg-sky', iconBg: 'bg-white/75' },
  { title: 'Music', description: 'Listen to calming sounds and mood-lifting music.', icon: Music, path: '/music', tint: 'bg-lavender', iconBg: 'bg-white/75' },
  { title: 'Games', description: 'Take a playful break with simple relaxing games.', icon: Gamepad2, path: '/games', tint: 'bg-mint', iconBg: 'bg-white/75' },
  { title: 'Breathing Exercises', description: 'Slow down and reset with guided breathing.', icon: Wind, path: '/breathing', tint: 'bg-sage', iconBg: 'bg-white/75' },
  { title: 'Mind Refreshing Videos', description: 'Take a short visual break and refresh your mind.', icon: PlayCircle, path: '/videos', tint: 'bg-sky', iconBg: 'bg-white/75' },
  { title: 'Laugh Aloud', description: 'Enjoy a joke, riddle, or something that makes you smile.', icon: Smile, path: '/jokes', tint: 'bg-blush', iconBg: 'bg-white/75' }
]
