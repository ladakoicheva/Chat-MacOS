const channels_list = document.querySelector('.channels-list');
const friends_list = document.querySelector('.friends-list');
const friends_count = document.querySelector('.friends-count');
const channels_count = document.querySelector('.channels_count');
const userFullname = document.querySelector('.userfullname');
const job = document.querySelector('.job');
const username = document.querySelector('.username');
const email = document.querySelector('.email');
const skype = document.querySelector('.skype');
const timezone = document.querySelector('.timezone');
const arrowBtn = document.getElementById('arrowbtn');
const profile_details = document.querySelector('.profile-details');
const arrow_btn_icon = document.querySelector('.arrow-btn-icon');
const chat = document.querySelector('.chat-wrapper');
const message_input = document.querySelector('.message-input');
const btn = document.querySelector('.send-message-btn');
const micro_icon = document.querySelector('.icon-micro');
const header_input = document.querySelector('.header-input')
console.log(header_input)
  const searchstatus = document.querySelector('.searchstatus');

const friends = [
  {
    id: 1,
    name: 'Orlando Diggs',
    isActive: true,
    avatar: './imgs/Photo.jpg',
  },
  {
    id: 2,
    isActive: true,
    name: 'Carmen Velasco',
    avatar: './imgs/avatar.png'
  },
  {
    id: 3,
    name: 'Marie Jensen',
    isActive: false,
    avatar: "./imgs/marie.jpg"
  },
  {
    id: 4,
    name: 'Alex Lee',
    isActive: false,
    avatar: "./imgs/alex.jpg"
  },
  {
    id: 5,
    name: 'Leo Gill',
    isActive: false,
    avatar: "./imgs/leo.jpg"
  },


  {
    id: 6,
    name: 'Britney Cooper',
    isActive: false,
    avatar: "./imgs/britney.jpg"
  },
];
const channels = [
  "general",
  "support",
  "marketing",
  "thailand",
  "bali",
  "poland",
  "australia",
  "jobs",
  "startups",
  "italy",
  "freelance",
  "design",
  "development",
  "networking",
  "events",
  "crypto",
  "ai-tools",
  "finance",
  "legal",
  "relocation",
  "germany",
  "spain",
  "portugal",
  "georgia",
  "turkey",
  "random",
  "offtopic",
  "feedback"
]
const user = {
  avatar: './imgs/user.png',
  fullname: 'Amilia Luna',
  isActive: true,
  job: 'UI Designer',
  username: '@amilia_lu',
  email: 'a-luna@gmail.com',
  skype: 'amiluna',
  timezone: '2:21 PM Local time'
};
const messages = [
  {
    id: Date.now(),
    name: 'Jeshua Stout',
    date: '',
    time: '6:38 PM',
    avatar: './imgs/Jeshua.jpg',
    message: '',
    image: "",
    image_reaction: {
      reaction: '',
      count: ''
    },
    mention: '@pierrhack I did for 6 days in Iceland',
    link: '',

  },
  {
    id: Date.now(),
    name: 'Harold Adams',
    date: 'Monday, October 22nd',
    time: '5:02 PM',
    avatar: './imgs/harold.jpg',
    message: 'Which country to visit next? This is a photo with my friends - celebrating in Bali 😎',
    image: "./imgs/Photo (4).jpg",
    image_reaction: {
      reaction: '😍',
      count: '3'
    },
    mention: '',
    link: 'my-top-places.jpg',

  },
  {
    id: Date.now(),
    name: 'Aada Laine',
    date: 'Yesterday',
    time: '11:54 AM',
    avatar: './imgs/aada.jpg',
    message: '',
    image: "",
    image_reaction: {
      reaction: '',
      count: ''
    },
    mention: '@har_adams wow it’s amazing, I want to buy a van and travelling next year 🚌',
    link: '',

  },
  {
    id: Date.now(),
    name: 'Nala Hester',
    date: 'Today',
    time: '11:54 AM',
    avatar: './imgs/nala.jpg',
    message: 'Working from a van in Australia isn’t feasible if you need internet. It may have improved over the last years but I spent some time in a camper van around Tasmania and internet was a real problem (and Tasmania is tiny compared to the rest of the country).',
    image: "",
    image_reaction: {
      reaction: '',
      count: ''
    },
    mention: '',
    link: '',

  },
  {
    id: Date.now(),
    name: 'Ramon Bateman',
    date: '',
    time: '11:59 AM',
    avatar: './imgs/ramon.jpg',
    message: ' What`s the reason for the van? Saving money or just like to get outside?If you`ve got a stable source of income you could always do some short term Airbnbs + buy a truck/topper, build a platform in the back. That way you can always convert it back to a truck and sleep in an apartment if you want.',
    image: "",
    image_reaction: {
      reaction: '',
      count: ''
    },
    mention: '@aa_da',
    link: '',

  },


]
const messagesLs = JSON.parse(localStorage.getItem('messages')) || messages;


const showUserMessages = (mess_data) => {
  mess_data.forEach((message) => {
    const mess = document.createElement('div');
    const isMentionMesssage = message.message || message.mention;
    const mention = message.mention ? `<span class="mention">${message.mention}</span>` : ''
    const mentionMesssage = isMentionMesssage ? `<p>${mention} ${message.message}</p>` : ''



    mess.className = 'messageWrap';
    mess.innerHTML = ` 
   
    ${message.date ? `<div class="divider-line">
      <span>${message.date}</span>
    </div>` : ''}
    <div class="message-item">

      <div class="user-avatar">
        <img src="${message.avatar}" alt="">
      </div>

      <div class="mess_content">

        <div class="mess_info" id = ${message.id}>
         <span class = 'closeBtn'>×</span>
          <h3>${message.name}</h3>
          <span>${message.time}</span>
          ${mentionMesssage}
          ${message.link ? `<a class="message-link" href="#">${message.link}</a>` : ''}
          ${message.image ? `<div class="file">
            <img src="${message.image}" alt="" />
            ${message.image_reaction ? `<div class="reaction">${message.image_reaction.reaction} <span>${message.image_reaction.count}</span></div>` : ''}
          </div>` : ''}
        </div>
      </div>

    </div>`;
    mess.querySelector('.closeBtn').onclick = () => deleteMessage(message.id, mess)
    chat.appendChild(mess);
  });

};

const showUserInfoPannel = () => {
  const status = document.querySelector('.user-info .user-status');

  if (status && user.isActive) {
    status.classList.add('active');
  }
  const fields = [
    { element: userFullname, value: user.fullname },
    { element: job, value: user.job },
    { element: username, value: user.username },
    { element: email, value: user.email },
    { element: skype, value: user.skype },
    { element: timezone, value: user.timezone }
  ];

  fields.forEach(({ element, value }) => {
    if (element) {
      element.textContent = value;

    }
  });

  email.href = `mailto:${user.email}`;
  skype.href = `skype:${user.skype}?chat`

};


const showChannels = () => {
  const channelsLi = channels.map((channel) => {
    const li = document.createElement('li');
    li.textContent = channel
    return li;
  })
  channels_list.append(...channelsLi);
  channels_count.textContent = channels.length;
}

const sendMessage = (audio) => {

  const currentTimeMS = Date.now();
  const date = new Date(currentTimeMS);
  const formattedTime = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });

  const weekday = date.toLocaleDateString('en-US', { weekday: 'long' });
  const text = message_input.value.trim();
  const isLink = text.includes('@');

  const messageData = {
    id: Date.now(),
    name: user.fullname,
    date: weekday,
    time: formattedTime,
    avatar: user.avatar,
    message: message_input.value,
    image: "",
    image_reaction: {
      reaction: '',
      count: ''
    },
    mention: '',
    link: '',
    audiosrc: audio,
  }


  if (isLink) {
    const words = text.split(' ');
    const filtered = words.filter((el) => el.includes('@'));
    const link = filtered[0];
    const index = messageData.message.indexOf(link);
    console.log(messageData.message, index)
    messageData.link = link;
    messageData.message = message_input.value.slice(0, index) + message_input.value.slice(index + link.length,);

  }


  // const audioElem = document.createElement('audio')
  // audioElem.controls = true
  // audioElem.src = audio


  // chat.append(audioElem);

  messagesLs.push(messageData);
  localStorage.setItem('messages', JSON.stringify(messagesLs));
  return messageData


}
const search_by_messages_links = (value) => {

  const trimmedValue = value.trim();
  const lowerCaseValue = trimmedValue.toLowerCase();


  chat.innerHTML = '';

  const searchData = trimmedValue === '' ? messagesLs : messagesLs.filter((messagedata) => {
    const message = (messagedata.message ).toLowerCase();
    const link = (messagedata.link ).toLowerCase();
    const mention = (messagedata.mention ).toLowerCase();

    return (
      message.includes(lowerCaseValue) ||
      link.includes(lowerCaseValue) ||
      mention.includes(lowerCaseValue)
    );
  });


  showUserMessages(searchData);

    searchstatus.classList.toggle('nofound',!searchData.length) 
    

};

const showNewMess = (data) => {
  const id = data.id
  const mess = document.createElement('div');
  mess.id = id;
  mess.className = 'messageWrap';

  const isMentionMesssage = data.message || data.mention;
  const mention = data.mention ? `<span class="mention">${data.mention}</span>` : '';
  const mentionMesssage = isMentionMesssage ? `<p>${mention} ${data.message}</p>` : '';

  mess.innerHTML = ` ${data.date ? `<div class="divider-line">
      <span>${data.date}</span>
    </div>` : ''}
    <div class="message-item" >
     <div class="user-avatar">
        <img src="${data.avatar}" alt=""> 
      </div>
      <div class="mess_content">

        <div class="mess_info" id = ${data.id}>
        
          <span class="closeBtn">×</span>
          
          <h3>${data.name}</h3>
          <span>${data.time}</span>
          
          ${mentionMesssage}
          ${data.link ? `<a class="message-link" href="#">${data.link}</a>` : ''}
          ${data.audiosrc ? `<audio src= ${data.audiosrc} controls = 'true'></audio>` : ''}
        </div>
      </div>

    </div>`;
  mess.querySelector('.closeBtn').onclick = () => deleteMessage(id, mess)

  message_input.value = '';
  btn.classList.remove('active')
  chat.appendChild(mess);
  chat.scrollBy(0, chat.scrollHeight + 500);
}

const deleteMessage = (id, el) => {

  const index = messagesLs.findIndex((el) => el.id === id);
  messagesLs.splice(index, 1);
  localStorage.setItem('messages', JSON.stringify(messagesLs));
  el.remove()

}





const showFriendsLi = () => {
  const list = friends
    .map((user) => {
      const li = document.createElement('li');
      li.className = 'friend-list-item';
      li.innerHTML = `
      <span class="user-status ${user.isActive ? 'active' : ''}"></span>
      <div class = 'user-avatar'><img src=${user.avatar || ''} alt = 'user-avatar'></div>
      <span>${user.name}</span>
    `;
      return li;
    })
  friends_list.append(...list);
  friends_count.textContent = friends.length
};

arrowBtn.onclick = () => {
  console.log(arrowBtn)
  profile_details.classList.toggle('hidden');
  arrow_btn_icon.classList.toggle('rotated');
}

message_input.oninput = () => {

  const isEmpty = message_input.value.trim() === '';
  btn.classList.toggle('active', !isEmpty);
  // const data = sendMessage();
  // btn.onclick = showNewMess(data)
}

btn.onclick = () => {
  const data = sendMessage();
  showNewMess(data);
}

let mediaRecorder;
let audioAll = []

micro_icon.onmousedown = async () => {
  audioAll = []
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  mediaRecorder = new MediaRecorder(stream);



  mediaRecorder.ondataavailable = function (e) {
    audioAll.push(e.data)
  }

  mediaRecorder.start()



  // mediaRecorder.onstop = () => {

  // }
}
micro_icon.onmouseup = () => {

  mediaRecorder.onstop = () => {
    const audioBlob = new Blob(audioAll, {
      type: 'audio/webm'
    })

    const urlAuidio = URL.createObjectURL(audioBlob);
    const data = sendMessage(urlAuidio);
    showNewMess(data)
    // const audio = document.createElement('audio')
    // audio.controls = true
    // audio.src = urlAuidio


    // document.querySelector('.audio').append(audio)
  }

  mediaRecorder.stop()
}
header_input.oninput = () => search_by_messages_links(header_input.value)



showChannels();
showFriendsLi();
showUserInfoPannel();
showUserMessages(messagesLs);





