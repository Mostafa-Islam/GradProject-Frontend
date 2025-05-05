import avatarKhalid from 'D:\\eng\\Project\\react\\Feed\\src\\assets\\khalid.jpg'
import avatarHany from 'D:\\eng\\Project\\react\\Feed\\src\\assets\\hany.jpg'
import avatarHazem from 'D:\\eng\\Project\\react\\Feed\\src\\assets\\hazem.jpg'
import postKhalid from 'D:\\eng\\Project\\react\\Feed\\src\\assets\\postKhalid.jpg'
import postHazem from 'D:\\eng\\Project\\react\\Feed\\src\\assets\\video.mp4'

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
      name: 'Mohamed Hazem',
      avatar: avatarHazem,
    },
    time: new Date('2025-04-27T18:45:00'),
    contentType: 'video',
    contentSrc: postHazem, 
    text: 'See my video from my trip to Idku',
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
