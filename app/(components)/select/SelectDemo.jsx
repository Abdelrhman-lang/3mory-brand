import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

export function SelectDemo() {
    return (
        <Select>
            <SelectTrigger className="w-full max-w-48 bg-transparent border-none focus:ring-0 focus:ring-offset-0 focus:outline-0 text-white text-md font-normal hover:text-accent transition-colors duration-300">
                <SelectValue placeholder="English" />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectLabel className="font-head text-gray-400 text-xs">Choose Language</SelectLabel>
                    <SelectItem value="en" className="font-text cursor-pointer hover:bg-blue-50">
                        English
                    </SelectItem>
                    <SelectItem value="ar" className="font-text cursor-pointer hover:bg-blue-50">
                        Arabic
                    </SelectItem>
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}
