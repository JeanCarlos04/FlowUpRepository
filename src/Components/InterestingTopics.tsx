import { exampleHashtagsDetailed } from "../Constants/Hashtags";

export default function InterestingTopics() {
  return (
    <>
      <section className="interestingTopics">
        <header className="topicsHeader">
          <h1 className="h1Topics">Interesting Topics</h1>
        </header>
        <ul className="ulTopics">
          {exampleHashtagsDetailed.map((hashtag) => {
            return (
              <li className="listaTopics" key={hashtag.id}>
                <p className="tittleTopics">
                  {hashtag.tag.charAt(0).toLocaleUpperCase() +
                    hashtag.tag.slice(1)}
                </p>
                <p className="popular">popularity: {hashtag.usageCount}</p>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
