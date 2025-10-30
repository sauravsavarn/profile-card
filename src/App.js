import "./style.css";
import { getLanguageEmoji } from "./utils/languageEmoji";

export default function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        {/* Should contain one Skill component
        for each web dev skill that you have,
        customized with props */}
        <div className="skill">
          <div className="skill-list">
            <SkillList skill="Java" />
            <SkillList skill="Python" />
            <SkillList skill="Angular" />
            <SkillList skill="SWIFT" />
            <SkillList skill="Java" />
            <SkillList skill="Payments" />
            <SkillList skill="Others" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Avatar() {
  //const style = { width: "120px", height: "120px", float: "center" };
  return (
    <img className="avatar" src="assets/images/my-pic.jpeg" alt="my-pic" />
  );
}

function Intro() {
  return (
    <div className="data">
      I am FullStack developer with 15+ years of experience.
    </div>
  );
}

// NOTE: Here Every time SkillList Component is rendered, all the code inside it is executed.
function SkillList(props) {
  // get the language emoji based on the language name.
  const langEmoji = getLanguageEmoji(props.skill);
  console.log(langEmoji);
  // const label = `${props.skill} langEmoji`;
  //
  var spanStyle = {
    // Calling the function directly here causes it to run on every re-render.
    backgroundColor:
      "#" +
      Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0"),
  };

  // return (
  //   <span style={spanStyle}>
  //     props.skill
  //     <img className="language-logo" src={langEmoji} alt="language-empji" />
  //   </span>
  // );

  return (
    <span style={spanStyle} role="img">
      {props.skill} {langEmoji}
    </span>
  );
}
