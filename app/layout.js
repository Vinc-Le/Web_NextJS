import './globals.css'; 

export const metadata = {
  title: 'Nhat Le',
  description: 'Portfolio của Nhat Le',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href='https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css' rel='stylesheet' />
      </head>
      <body>
        
        <main>
          {children}
        </main>

        
      </body>
    </html>
  );
}