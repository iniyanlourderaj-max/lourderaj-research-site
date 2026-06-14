import { people } from '../data/people.js';

const peopleImages = {
  'upakarasamy lourderaj': '/niser-people-images/upakarasamy-lourderaj.png',
  'soumya shaswati sahu': '/niser-people-images/Soumya.png',
  'siddharth s dutta': '/niser-people-images/siddharth.png',
  'siddhuram rana': '/niser-people-images/siddhuram-rana.jpg',
  'prayag sahu': '/niser-people-images/Prayag.png',
  'huda nisma u p': '/niser-people-images/Huda.png',
  'shreya das': '/niser-people-images/shreya-das.jpeg',
  'ritu raj': '/niser-people-images/Ritu.png',
  pratyaksha: '/niser-people-images/Pratyaksha.png',
  ozasvita: '/niser-people-images/ozasvita.jpg',
  'sriram vignesh': '/niser-people-images/sriram-vignesh.jpg',
  'suman kumar mandal': '/niser-people-images/suman-kumar-mandal.jpg',
};

const getInitials = (name) => name
  .split(' ')
  .filter(Boolean)
  .slice(0, 2)
  .map((part) => part[0])
  .join('');

const peopleGroups = [
  { role: 'Group Leader', title: 'Group Leader', className: 'leaderGroup' },
  { role: 'Ph.D.', title: 'Ph.D. Researchers', className: 'phdGroup' },
  { role: 'M.Sc.', title: 'M.Sc. Researchers', className: 'mscGroup' },
];

function PersonCard({ person }) {
  const image = peopleImages[person.name.toLowerCase()];

  return (
    <article className="person">
      <div className="personIdentity">
        {image ? (
          <img
            className="personAvatar"
            src={image}
            alt={`${person.name}, ${person.role}`}
          />
        ) : (
          <div className="personAvatar personInitials" aria-hidden="true">
            {getInitials(person.name)}
          </div>
        )}
        <div>
          <span>{person.role}</span>
          <h3>{person.name}</h3>
        </div>
      </div>
      <p>{person.interests}</p>
      <a href={`mailto:${person.email}`}>{person.email}</a>
    </article>
  );
}

export default function People() {
  return (
    <section id="people" className="section">
      <p className="eyebrow">People</p>
      <h2>Group Members</h2>
      <div className="peopleHierarchy">
        {peopleGroups.map((group) => {
          const groupMembers = people.filter((person) => person.role === group.role);

          return (
            <section className={`peopleGroup ${group.className}`} key={group.role}>
              <div className="peopleGroupHeading">
                <h3>{group.title}</h3>
                <span>{groupMembers.length}</span>
              </div>
              <div className="peopleGrid">
                {groupMembers.map((person) => (
                  <PersonCard person={person} key={person.email} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
