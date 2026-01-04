/** Structure of the inputs for the global page template. */
interface templateProps {
    /** Page content to render. */
    'children': React.ReactNode
}

/** Content and systems that renders or are available on every page or component. */
export default function Template(props: templateProps): React.ReactNode {
    return (
        <>
            { props.children }
        </>
    )
}
