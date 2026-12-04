import { useEffect, useRef } from 'react';
import action from '@salesforce-ux/design-system/assets/icons/action-sprite/svg/symbols.svg';
import custom from '@salesforce-ux/design-system/assets/icons/custom-sprite/svg/symbols.svg';
import utility from '@salesforce-ux/design-system/assets/icons/utility-sprite/svg/symbols.svg';
import standard from '@salesforce-ux/design-system/assets/icons/standard-sprite/svg/symbols.svg';
import doctype from '@salesforce-ux/design-system/assets/icons/doctype-sprite/svg/symbols.svg';
import Icon from '@salesforce/design-system-react/components/icon';
import IconSettings from '@salesforce/design-system-react/components/icon-settings';

const sprites = [action, custom, utility, standard, doctype];

// `onRequestIconPath` returns a reference to an inline symbol, so the page
// puts the sprite files in the DOM first.
const OnRequestIconPath = () => {
	const spriteInlineContainer = useRef<HTMLDivElement>(null);

	useEffect(() => {
		Promise.all(sprites.map((sprite) => fetch(sprite).then((r) => r.text())))
			.then((texts) => {
				if (spriteInlineContainer.current) {
					spriteInlineContainer.current.innerHTML = texts.join('');
				}
			})
			.catch(() => undefined);
	}, []);

	return (
		<IconSettings onRequestIconPath={({ name }) => `#${name}`}>
			<div ref={spriteInlineContainer} />
			<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
				<div className="slds-col_padded">
					<Icon
						assistiveText={{ label: 'Account' }}
						category="standard"
						name="account"
						size="small"
					/>
				</div>
				<div className="slds-col_padded">
					<Icon
						assistiveText={{ label: 'Announcement' }}
						category="utility"
						name="announcement"
						size="small"
					/>
				</div>
				<div className="slds-col_padded">
					<Icon
						assistiveText={{ label: 'Description' }}
						category="action"
						name="description"
						size="small"
					/>
				</div>
				<div className="slds-col_padded">
					<Icon
						assistiveText={{ label: 'XML' }}
						category="doctype"
						name="xml"
						size="small"
					/>
				</div>
				<div className="slds-col_padded">
					<Icon
						assistiveText={{ label: 'custom5' }}
						category="custom"
						name="custom5"
						size="small"
					/>
				</div>
			</div>
		</IconSettings>
	);
};

export default OnRequestIconPath;
