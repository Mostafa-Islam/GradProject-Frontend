import avatarKhalid from '../../assets/khalid.jpg'
import avatarHany from '../../assets/hany.jpg'
import avatarHazem from '../../assets/hazem.jpg'
import postKhalid from '../../assets/postKhalid.jpg'
import postJinzo from '../../assets/jinzo.jpg'

const posts = [{
    user: {
      name: 'Khalid Osama',
      avatar: avatarKhalid, 
    },
    time: new Date('2025-05-04T08:30:00Z'),
    contentType: 'image',
    contentSrc: postKhalid, 
    text: 'With my friend Ahmed Hany from Kafr el Sheikh',
    isFirstPost: true,
  },
  {
    user: {
      name: 'Ahmed Hany',
      avatar: avatarHany,
    },
    time: new Date('2025-05-03T10:00:00'),
    contentType: 'text',
    contentSrc: './assets/avatar.jpg', 
    text: "During my trip to Egypt, I explored the iconic pyramids, stood in awe of the serene Nile River, and visited the Grand Egyptian Museum. The museum showcased incredible ancient artifacts, enriching my understanding of Egypt's rich history and culture. It was a truly unforgettable journey filled with wonder and discovery.",
  },
  {
    user: {
      name: 'Omar Ahmed',
      avatar: avatarHazem,
    },
    time: new Date('2025-04-27T18:45:00'),
    contentType: 'image',
    contentSrc: postJinzo, 
    text: 'See my video from my trip to Rasheed',
  },
  {
    user: {
      name: 'Mostafa Islam',
      avatar: avatarHany,
    },
    time: new Date('2025-03-01T14:00:00'),
    contentType: 'text',
    contentSrc: '', 
    text: "I love this website",
  }
];

export default posts;
