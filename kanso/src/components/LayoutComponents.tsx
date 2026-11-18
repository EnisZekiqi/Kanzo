
interface PageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  as?: 'div' | 'section' | 'main'
}
const LayoutComponents = ({ 
  children, 
  as: Component = 'div', 
  className = '', 
  ...props 
}: PageContainerProps) => {
    return ( 
    <Component 
        className={`py-10 px-5 md:px-0 md:py-20 text-copy ${className}`}
        {...props}
        >
        {children}
        </Component>
     );
}
 
export default LayoutComponents;