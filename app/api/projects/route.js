const projects = [
  { id: 1, title: "Project 1", description: "This is project 1", image: "/images/project1.jpg" },
  { id: 2, title: "Project 2", description: "This is project 2", image: "/images/project2.jpg" },
  { id: 3, title: "Project 3", description: "This is project 3", image: "/images/project1.jpg" },
  { id: 4, title: "Project 4", description: "This is project 4", image: "/images/project2.jpg" },
  { id: 5, title: "Project 5", description: "This is project 5", image: "/images/project1.jpg" }
];

export async function GET() {
  return new Response(JSON.stringify(projects), { status: 200 });
}
