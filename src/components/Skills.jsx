import { SKILLS } from '../data/portfolio'

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <div className="sec-title reveal">Skills</div>
        <h2 className="reveal">Tools of the trade</h2>
        <div className="groups">
          {SKILLS.map((group, index) => (
            <div className={`glass group reveal d${(index % 3) + 1}`} key={group.title}>
              <h3>{group.title}</h3>
              <div className="chips">
                {group.items.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
