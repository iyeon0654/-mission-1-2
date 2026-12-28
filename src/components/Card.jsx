// 흰 배경과 테두리가 있는 상자. children 자리에 원하는 내용을 넣는다.
export default function Card({ children }) {
  return <div className="card">{children}</div>
}
