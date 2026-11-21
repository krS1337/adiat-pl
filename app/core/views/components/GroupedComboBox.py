from PySide6.QtWidgets import QComboBox, QToolTip
from PySide6.QtGui import QStandardItemModel, QStandardItem, QFont, QCursor
from PySide6.QtCore import Qt


class GroupedComboBox(QComboBox):
    """A custom QComboBox with grouped items, where each group has a non-selectable header.

    Extends QComboBox to support grouping items under non-selectable header items,
    optional translated display labels with canonical keys stored in Qt.UserRole,
    and per-item hover tooltips in the dropdown list.
    """

    def __init__(self, parent=None):
        """Initialize the GroupedComboBox.

        Args:
            parent: Parent widget for the combo box. Defaults to None.
        """
        super(GroupedComboBox, self).__init__(parent)
        self.setModel(QStandardItemModel(self))
        if self.view() is not None:
            self.view().setMouseTracking(True)
            self.view().entered.connect(self._on_item_hovered)

    def _on_item_hovered(self, index):
        """Show the hovered item's tooltip immediately while the popup list is open."""
        if not index.isValid() or self.view() is None or not self.view().isVisible():
            return
        tooltip = index.data(Qt.ToolTipRole)
        if tooltip:
            QToolTip.showText(QCursor.pos(), str(tooltip), self.view())
        else:
            QToolTip.hideText()

    def add_group(self, groupName, items, groupDisplayName=None):
        """Add a group of items under a non-selectable group header.

        Args:
            groupName: The canonical name of the group (or displayed header if groupDisplayName is None).
            items: List of item strings OR dicts/tuples with display label, canonical key, and tooltip.
            groupDisplayName: Optional translated header text to display instead of '---' + groupName + '---'.
        """
        header_text = groupDisplayName if groupDisplayName else ('---' + str(groupName) + '---')
        groupItem = QStandardItem(header_text)
        groupItem.setData(groupName, Qt.UserRole)
        groupItem.setFlags(Qt.NoItemFlags)  # Make it non-selectable
        font = QFont()
        font.setBold(True)
        groupItem.setFont(font)
        self.model().appendRow(groupItem)

        # Add the items under the group
        for item in items:
            if isinstance(item, dict):
                display_text = item.get('display', item.get('label', ''))
                canonical_key = item.get('key', item.get('label', display_text))
                tooltip = item.get('tooltip', '')
            elif isinstance(item, (tuple, list)) and len(item) >= 2:
                display_text = item[0]
                canonical_key = item[1]
                tooltip = item[2] if len(item) >= 3 else ''
            else:
                display_text = str(item)
                canonical_key = str(item)
                tooltip = ''

            childItem = QStandardItem(display_text)
            childItem.setData(canonical_key, Qt.UserRole)
            if tooltip:
                childItem.setToolTip(tooltip)
            self.model().appendRow(childItem)

    def setCurrentText(self, text):
        """Select item by either display text or canonical key stored in Qt.UserRole."""
        super(GroupedComboBox, self).setCurrentText(text)
        if self.currentText() == text:
            return
        model = self.model()
        if model is None:
            return
        for row in range(model.rowCount()):
            item = model.item(row)
            if item is not None and (item.flags() & Qt.ItemIsSelectable):
                if item.data(Qt.UserRole) == text or item.text() == text:
                    self.setCurrentIndex(row)
                    return
