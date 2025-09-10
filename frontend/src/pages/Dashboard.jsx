import {getStoredUser} from "../utils/auth"

const Dashboard = () => {
  const user = getStoredUser();

  return (
    <main className="container w-50 shadow rounded-2 mt-5 text-center p-3">
      <h4>Welcome {user?.isAdmin ? 'Admin' : user.name.charAt(0).toUpperCase() + user.name.slice(1)}</h4>
      <p className="indented">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Facilis culpa modi vel. Minima, quia eum soluta suscipit quis rem facilis delectus quibusdam provident quam sed et earum ut error nesciunt?
      Reprehenderit officia quisquam quos ipsam soluta beatae sunt dicta quae, blanditiis facere consectetur? Earum ullam necessitatibus nemo eligendi quam atque quis? Corrupti veritatis accusamus ducimus saepe maxime quibusdam, et animi.
      Debitis repudiandae id est. Consequatur rerum harum commodi pariatur earum dignissimos repudiandae similique repellendus esse dolor nisi, nobis, illum asperiores eaque ab voluptate non dicta iure sequi natus mollitia excepturi.</p>
    </main>
  )
}

export default Dashboard