function Profile() {
  return (
    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Katherine_Johnson_1983.jpg/1200px-Katherine_Johnson_1983.jpg"
    alt="Image Name"/>
  );
}

export default function Gallery () {
  return (
    <section>
      <h1 style={{backgroundColor:'red'}}>Dazzling Skill Gorakhpur</h1>
      <h3>Dazzling skill is the best coaching centre</h3>
      <Profile/>
      <Profile/>
    </section>
  );
}
