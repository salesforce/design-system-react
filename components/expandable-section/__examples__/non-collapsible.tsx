// `~` is replaced with design-system-react at runtime
import ExpandableSection from '@salesforce/design-system-react/components/expandable-section';

export default function ExpandableSectionNonCollapsible() {
	return (
		<ExpandableSection
			id="non-collapsible-expandable-section"
			nonCollapsible
			title="Section Title"
		>
			<p>
				Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis
				vestibulum. Fusce dapibus, tellus ac cursus commodo, tortor mauris
				condimentum nibh, ut fermentum massa justo sit amet risus. Lorem ipsum
				dolor sit amet, consectetur adipiscing elit. Nullam quis risus eget urna
				mollis ornare vel eu leo.
			</p>
		</ExpandableSection>
	);
}
