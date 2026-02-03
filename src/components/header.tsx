import { Button } from "@/components/ui/button"

type HeaderProps = {
  title: string,
  nav: { label: string, href: string }[],
}

export default function Header(props: HeaderProps) {
  return (
    <header className="w-full flex justify-between">
      <div className="flex gap-6">
        <h1 className="text-lg font-semibold">
          {props.title}
        </h1>
        <nav className="flex gap-6">
          {props.nav.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>


      <form action="/auth/logout" method="post">
        <Button type="submit">
          Sign out
        </Button>
      </form>
    </header>
  )
}
